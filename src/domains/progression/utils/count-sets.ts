import type { ExerciseLogEntry } from '@domains/seance-active/types/exercise-log-entry'

// Une série à zéro répétition n'a pas été faite.
export const countSets = (exercises: ExerciseLogEntry[]): number =>
  exercises.flatMap(({ sets }) => sets).filter(({ reps }) => reps > 0).length
