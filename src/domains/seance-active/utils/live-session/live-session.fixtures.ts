import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import type { WorkoutSession } from '@domains/seances/types/workout-session'
import type { SetLogEntry } from '../../types/set-log-entry'

export const START = 1_800_000_000_000

export const aSet = (weight: number, reps: number): SetLogEntry => ({ weight, reps, rir: null })

const exercise = (id: string, sets: number, linkedToNext = false): SessionExercise => ({
  id,
  libraryExerciseId: `lib-${id}`,
  name: id,
  thumbnailUrl: '',
  targetLabel: `${sets} × 8-12`,
  restLabel: '90s',
  linkedToNext,
})

// A seul, B et C en superset
export const program: WorkoutSession = {
  id: 'pull',
  name: 'Pull A',
  focusLabel: 'Pull',
  imageUrl: '',
  exercises: [exercise('a', 2), exercise('b', 2, true), exercise('c', 2)],
}

export const replacement: LibraryExercise = {
  id: 'lib-x',
  name: 'x',
  muscleGroup: 'dos',
  movement: 'pull',
  equipment: 'Machine',
  thumbnailUrl: '',
  primaryMuscles: [],
  secondaryMuscles: [],
}
