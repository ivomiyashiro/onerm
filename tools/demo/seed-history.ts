/**
 * Demo history (#382): a development tool, run from the Mac, never by the app. It fills the
 * development build on the emulator with weeks of finished workouts of the active routine, so a
 * demo can show the app with data right after recording the onboarding.
 *
 *   bun run demo:history                 8 weeks, then reopens the app on Metro :8081
 *   bun run demo:history --weeks 12      more history
 *   bun run demo:history --metro 8082    reopens it on another Metro
 *   bun run demo:history --force         adds them even if there are finished workouts
 *
 * It stops the app, copies its SQLite database out with `adb run-as` (debug builds only), writes the
 * rows with the `sqlite3` of macOS and copies it back. The rows are local and `_dirty`: a guest
 * keeps them on the phone; with an account, they are backed up like any other workout.
 */
import { spawnSync } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { join } from 'node:path';

import { planHistory, type DemoDay, type DemoExercise, type DemoWorkout } from './history';

const PACKAGE = 'com.training.onerm';
const DB_DIR = 'files/SQLite';
const DB_FILES = ['onerm.db', 'onerm.db-wal', 'onerm.db-shm'];
const ADB = join(
  process.env.ANDROID_HOME ?? join(homedir(), 'Library/Android/sdk'),
  'platform-tools/adb',
);

/** A believable first load for a novice, by equipment; accessories start lighter. */
const START_KG: Record<string, number> = {
  barbell: 40,
  machine: 40,
  cable: 30,
  dumbbell: 14,
  kettlebell: 12,
};
const ACCESSORY_SHARE = 0.6;
const DEFAULT_STEP_KG = 2.5;
const MAX_DB_BYTES = 512 * 1024 * 1024;

function main(): void {
  const args = process.argv.slice(2);
  const weeks = Number(option(args, '--weeks') ?? 8);
  const metro = option(args, '--metro') ?? '8081';
  const force = args.includes('--force');
  if (!Number.isInteger(weeks) || weeks < 1)
    fail('--weeks takes a whole number of weeks, 1 or more.');
  // It goes into a command run by the device's shell.
  if (!/^\d{1,5}$/.test(metro)) fail('--metro takes the port of Metro, like 8081.');

  adb(['shell', 'am', 'force-stop', PACKAGE]);
  // A copy of the person's data: removed whatever happens.
  const dir = mkdtempSync(join(tmpdir(), 'onerm-demo-'));
  process.on('exit', () => rmSync(dir, { recursive: true, force: true }));
  const db = join(dir, 'onerm.db');
  for (const file of DB_FILES) {
    // The -wal holds most of the data while the app runs, often over spawnSync's 1 MB default.
    const out = spawnSync(ADB, ['exec-out', 'run-as', PACKAGE, 'cat', `${DB_DIR}/${file}`], {
      maxBuffer: MAX_DB_BYTES,
    });
    if (out.status === 0 && out.stdout.length > 0) writeFileSync(join(dir, file), out.stdout);
  }
  if (!existsSync(db))
    fail(
      "Couldn't read the app's database: is the development build installed and the emulator on?",
    );

  const profile = query<{
    userId: string | null;
    daysPerWeek: number;
    routineId: string | null;
    done: number;
    increments: string;
  }>(
    db,
    `select user_id as userId, days_per_week as daysPerWeek, active_routine_id as routineId,
       onboarding_completed_at is not null as done, load_increments_kg as increments
     from profiles where deleted_at is null`,
  )[0];
  if (!profile?.done || profile.routineId === null) {
    fail('Finish the onboarding, with an active routine, before loading the history.');
  }
  const [{ finished, inProgress }] = query<{ finished: number; inProgress: number }>(
    db,
    `select sum(status = 'finished') as finished, sum(status = 'in_progress') as inProgress
     from workouts where deleted_at is null`,
  );
  if (inProgress > 0) fail('A workout is in progress: finish or discard it first.');
  if (finished > 0 && !force) {
    fail(
      `There are already ${finished} finished workouts. Use --force to add the history anyway (it doesn't check for days that repeat).`,
    );
  }

  const routine = query<{ name: string }>(
    db,
    `select name from routines where id = ${sqlText(profile.routineId)}`,
  )[0];
  const days = readDays(
    db,
    profile.routineId,
    JSON.parse(profile.increments) as Record<string, number>,
  );
  const workouts = planHistory({ days, daysPerWeek: profile.daysPerWeek, weeks, now: new Date() });

  const sql = [
    'begin;',
    ...workouts.flatMap((w) => insertWorkout(w, profile.userId, profile.routineId!, routine.name)),
    'commit;',
    // Everything into the main file: the app's -wal and -shm are left behind and removed.
    'pragma wal_checkpoint(truncate);',
  ].join('\n');
  sqlite(db, sql);

  // The app's -wal belongs to the old file: removed first, so it is never replayed over the new one.
  adb(['shell', 'run-as', PACKAGE, 'rm', '-f', `${DB_DIR}/onerm.db-wal`, `${DB_DIR}/onerm.db-shm`]);
  const back = spawnSync(
    ADB,
    ['exec-in', 'run-as', PACKAGE, 'sh', '-c', `cat > ${DB_DIR}/onerm.db`],
    {
      input: readFileSync(db),
    },
  );
  if (back.status !== 0) fail(`Couldn't copy the database back to the emulator: ${back.stderr}`);
  adb([
    'shell',
    'am',
    'start',
    '-a',
    'android.intent.action.VIEW',
    '-d',
    `exp+onerm://expo-development-client/?url=http%3A%2F%2F10.0.2.2%3A${metro}`,
    PACKAGE,
  ]);

  const sets = workouts.reduce((n, w) => n + w.exercises.reduce((m, e) => m + e.sets.length, 0), 0);
  console.log(
    `Done: ${workouts.length} workouts (${sets} sets) of «${routine.name}» over ${weeks} weeks.`,
  );
}

function readDays(db: string, routineId: string, increments: Record<string, number>): DemoDay[] {
  const rows = query<{
    dayId: string;
    dayName: string;
    id: string;
    exerciseId: string;
    role: 'main' | 'accessory';
    sets: number;
    repMin: number;
    repMax: number;
    restSeconds: number;
    targetRir: number;
    loadType: 'external' | 'bodyweight';
    isUnilateral: number;
    equipment: string;
  }>(
    db,
    `select d.id as dayId, d.name as dayName, e.id, e.exercise_id as exerciseId, e.role, e.sets,
       e.rep_min as repMin, e.rep_max as repMax, e.rest_seconds as restSeconds,
       e.target_rir as targetRir, x.load_type as loadType, x.is_unilateral as isUnilateral,
       x.primary_equipment as equipment
     from routine_days d
     join routine_exercises e on e.routine_day_id = d.id and e.deleted_at is null
     join exercises x on x.id = e.exercise_id
     where d.routine_id = ${sqlText(routineId)} and d.deleted_at is null
     order by d.position, e.position`,
  );
  const days = new Map<string, DemoDay>();
  for (const row of rows) {
    const day = days.get(row.dayId) ?? { id: row.dayId, name: row.dayName, exercises: [] };
    days.set(row.dayId, day);
    const stepKg = increments[row.equipment] ?? DEFAULT_STEP_KG;
    const base = (START_KG[row.equipment] ?? 20) * (row.role === 'main' ? 1 : ACCESSORY_SHARE);
    const exercise: DemoExercise = {
      routineExerciseId: row.id,
      exerciseId: row.exerciseId,
      role: row.role,
      sets: row.sets,
      repMin: row.repMin,
      repMax: row.repMax,
      restSeconds: row.restSeconds,
      targetRir: row.targetRir,
      loadType: row.loadType,
      isUnilateral: row.isUnilateral === 1,
      // On the equipment's own steps, like a load the person could pick.
      startKg:
        row.loadType === 'bodyweight' ? null : Math.max(stepKg, Math.round(base / stepKg) * stepKg),
      stepKg,
    };
    day.exercises.push(exercise);
  }
  if (days.size === 0) fail('The active routine has no exercises.');
  return [...days.values()];
}

function insertWorkout(
  workout: DemoWorkout,
  userId: string | null,
  routineId: string,
  routineName: string,
): string[] {
  const id = randomUUID();
  const user = userId === null ? 'null' : sqlText(userId);
  const sync = (at: number) => `${user}, ${at}, ${at}, 1`;
  const lines = [
    `insert into workouts (id, user_id, created_at, updated_at, _dirty, routine_id, routine_day_id,
       routine_name_snapshot, day_name_snapshot, status, started_at, finished_at)
     values (${sqlText(id)}, ${sync(workout.finishedAt)}, ${sqlText(routineId)}, ${sqlText(workout.day.id)},
       ${sqlText(routineName)}, ${sqlText(workout.day.name)}, 'finished', ${workout.startedAt}, ${workout.finishedAt});`,
  ];
  workout.exercises.forEach(({ exercise: e, sets }, position) => {
    const exerciseRowId = randomUUID();
    lines.push(
      `insert into workout_exercises (id, user_id, created_at, updated_at, _dirty, workout_id,
         routine_exercise_id, planned_exercise_id, exercise_id, position, status, role, sets, rep_min,
         rep_max, rest_seconds, target_rir, load_type, is_unilateral)
       values (${sqlText(exerciseRowId)}, ${sync(workout.finishedAt)}, ${sqlText(id)},
         ${sqlText(e.routineExerciseId)}, ${sqlText(e.exerciseId)}, ${sqlText(e.exerciseId)}, ${position},
         'done', ${sqlText(e.role)}, ${e.sets}, ${e.repMin}, ${e.repMax}, ${e.restSeconds}, ${e.targetRir},
         ${sqlText(e.loadType)}, ${e.isUnilateral ? 1 : 0});`,
    );
    sets.forEach((set, setPosition) => {
      const load = set.loadKg === null ? 'null' : set.loadKg;
      // I-05: a unilateral set has reps and effort per side, and none in the bilateral columns.
      const effort = e.isUnilateral
        ? `null, null, ${set.reps}, ${set.reps}, ${set.rir}, ${set.rir}`
        : `${set.reps}, ${set.rir}, null, null, null, null`;
      lines.push(
        `insert into workout_sets (id, user_id, created_at, updated_at, _dirty, workout_exercise_id,
           position, load_kg, reps, rir, reps_left, reps_right, rir_left, rir_right, is_warmup, completed_at)
         values (${sqlText(randomUUID())}, ${sync(set.completedAt)}, ${sqlText(exerciseRowId)}, ${setPosition},
           ${load}, ${effort}, 0, ${set.completedAt});`,
      );
    });
  });
  return lines;
}

function query<T>(db: string, sql: string): T[] {
  const out = sqlite(db, sql, ['-json']);
  return out.trim() === '' ? [] : (JSON.parse(out) as T[]);
}

function sqlite(db: string, sql: string, flags: string[] = []): string {
  const out = spawnSync('sqlite3', [...flags, db], { input: sql, encoding: 'utf8' });
  if (out.status !== 0 || out.stderr) fail(`sqlite3: ${out.stderr}`);
  return out.stdout;
}

function adb(args: string[]): void {
  const out = spawnSync(ADB, args, { encoding: 'utf8' });
  if (out.status !== 0) fail(`adb ${args.join(' ')}: ${out.stderr || out.stdout}`);
}

function sqlText(value: string): string {
  return `'${value.replaceAll("'", "''")}'`;
}

function option(args: string[], name: string): string | undefined {
  const index = args.indexOf(name);
  return index === -1 ? undefined : args[index + 1];
}

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

main();
