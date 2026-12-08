/**
 * The demo history (#382): weeks of finished workouts of a routine, with a believable double
 * progression. Pure: the dates, the ids and the starting loads come from the caller.
 */

export interface DemoExercise {
  routineExerciseId: string;
  exerciseId: string;
  role: 'main' | 'accessory';
  sets: number;
  repMin: number;
  repMax: number;
  restSeconds: number;
  targetRir: number;
  loadType: 'external' | 'bodyweight';
  isUnilateral: boolean;
  /** The first session's load; null for bodyweight. */
  startKg: number | null;
  /** What the load goes up by once the reps reach the top of the range. */
  stepKg: number;
}

export interface DemoDay {
  id: string;
  name: string;
  exercises: DemoExercise[];
}

export interface DemoSet {
  loadKg: number | null;
  reps: number;
  rir: number;
  completedAt: number;
}

export interface DemoWorkout {
  day: DemoDay;
  startedAt: number;
  finishedAt: number;
  exercises: { exercise: DemoExercise; sets: DemoSet[] }[];
}

/** The training weekdays for each number of days a week (0 is Sunday). */
const WEEKDAYS: Record<number, number[]> = {
  2: [1, 4],
  3: [1, 3, 5],
  4: [1, 2, 4, 5],
  5: [1, 2, 3, 4, 5],
  6: [1, 2, 3, 4, 5, 6],
};
const START_HOUR = 18;
const START_MINUTE = 30;
const SET_SECONDS = 40;
const COOL_DOWN_MS = 5 * 60_000;

/**
 * The workouts of the last `weeks` weeks before `now`, on the usual weekdays, cycling through the
 * routine's days in order. Each exercise starts at the bottom of its range and adds a rep a
 * session; at the top, the load goes up by a step and the reps go back to the bottom.
 */
export function planHistory({
  days,
  daysPerWeek,
  weeks,
  now,
}: {
  days: DemoDay[];
  daysPerWeek: number;
  weeks: number;
  now: Date;
}): DemoWorkout[] {
  const weekdays = WEEKDAYS[daysPerWeek] ?? WEEKDAYS[3];
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const progress = new Map<string, { loadKg: number | null; reps: number }>();
  const workouts: DemoWorkout[] = [];

  const date = new Date(today);
  date.setDate(date.getDate() - weeks * 7);
  for (; date < today; date.setDate(date.getDate() + 1)) {
    if (!weekdays.includes(date.getDay())) continue;
    const day = days[workouts.length % days.length];
    const startedAt = new Date(date);
    startedAt.setHours(START_HOUR, START_MINUTE, 0, 0);
    let clock = startedAt.getTime();

    const exercises = day.exercises.map((exercise) => {
      const state = progress.get(exercise.routineExerciseId) ?? {
        loadKg: exercise.loadType === 'bodyweight' ? null : exercise.startKg,
        reps: exercise.repMin,
      };
      const sets = Array.from({ length: exercise.sets }, (_, index) => {
        const last = index === exercise.sets - 1;
        clock += SET_SECONDS * 1000;
        const set: DemoSet = {
          loadKg: state.loadKg,
          // The last set is the hardest: one rep less when there is room, and closer to failure.
          reps: last && state.reps > exercise.repMin ? state.reps - 1 : state.reps,
          rir: last ? Math.max(0, exercise.targetRir - 1) : exercise.targetRir,
          completedAt: clock,
        };
        if (!last) clock += exercise.restSeconds * 1000;
        return set;
      });
      progress.set(exercise.routineExerciseId, next(exercise, state));
      return { exercise, sets };
    });

    workouts.push({
      day,
      startedAt: startedAt.getTime(),
      finishedAt: clock + COOL_DOWN_MS,
      exercises,
    });
  }
  return workouts;
}

function next(
  exercise: DemoExercise,
  { loadKg, reps }: { loadKg: number | null; reps: number },
): { loadKg: number | null; reps: number } {
  if (reps < exercise.repMax) return { loadKg, reps: reps + 1 };
  // Bodyweight has no load to raise: it stays at the top of the range.
  if (loadKg === null) return { loadKg, reps };
  return { loadKg: loadKg + exercise.stepKg, reps: exercise.repMin };
}
