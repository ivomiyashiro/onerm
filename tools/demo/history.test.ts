import { planHistory, type DemoDay, type DemoExercise } from './history';

const press: DemoExercise = {
  routineExerciseId: 're-press',
  exerciseId: 'ex-press',
  role: 'main',
  sets: 3,
  repMin: 8,
  repMax: 10,
  restSeconds: 120,
  targetRir: 3,
  loadType: 'external',
  isUnilateral: false,
  startKg: 40,
  stepKg: 2.5,
};
const dips: DemoExercise = {
  ...press,
  routineExerciseId: 're-dips',
  exerciseId: 'ex-dips',
  loadType: 'bodyweight',
  startKg: null,
};
const dayA: DemoDay = { id: 'day-a', name: 'Día A', exercises: [press] };
const dayB: DemoDay = { id: 'day-b', name: 'Día B', exercises: [dips] };
// Wednesday 9 December 2026, mid-morning.
const now = new Date(2026, 11, 9, 10, 0);

describe('planHistory', () => {
  it('trains on the usual weekdays of the weeks before today, cycling through the days', () => {
    const workouts = planHistory({ days: [dayA, dayB], daysPerWeek: 3, weeks: 2, now });

    expect(workouts.map((w) => new Date(w.startedAt).toDateString())).toEqual(
      [
        new Date(2026, 10, 25),
        new Date(2026, 10, 27),
        new Date(2026, 10, 30),
        new Date(2026, 11, 2),
        new Date(2026, 11, 4),
        new Date(2026, 11, 7),
      ].map((d) => d.toDateString()),
    );
    expect(workouts.map((w) => w.day.name)).toEqual([
      'Día A',
      'Día B',
      'Día A',
      'Día B',
      'Día A',
      'Día B',
    ]);
  });

  it('adds a rep a session, and at the top of the range raises the load and starts over', () => {
    const workouts = planHistory({ days: [dayA], daysPerWeek: 3, weeks: 2, now });

    const firstSets = workouts.map((w) => w.exercises[0].sets[0]);
    expect(firstSets.map((s) => [s.loadKg, s.reps])).toEqual([
      [40, 8],
      [40, 9],
      [40, 10],
      [42.5, 8],
      [42.5, 9],
      [42.5, 10],
    ]);
  });

  it('makes the last set the hardest, and keeps bodyweight sets without a load', () => {
    const [, second] = planHistory({ days: [dayA, dayB], daysPerWeek: 3, weeks: 2, now });
    const [pressDay] = planHistory({ days: [dayA], daysPerWeek: 3, weeks: 2, now }).slice(1);

    expect(pressDay.exercises[0].sets.map((s) => [s.reps, s.rir])).toEqual([
      [9, 3],
      [9, 3],
      [8, 2],
    ]);
    expect(second.exercises[0].sets.every((s) => s.loadKg === null)).toBe(true);
  });

  it('logs the sets in order, after the start, and finishes after the last one', () => {
    const [workout] = planHistory({ days: [dayA], daysPerWeek: 3, weeks: 1, now });
    const times = workout.exercises[0].sets.map((s) => s.completedAt);

    expect(times[0]).toBeGreaterThan(workout.startedAt);
    expect([...times].sort((a, b) => a - b)).toEqual(times);
    expect(workout.finishedAt).toBeGreaterThan(times[times.length - 1]);
  });
});
