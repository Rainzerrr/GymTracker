import type { ExerciseLogEntry } from '@domains/seance-active/types/exercise-log-entry'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import type { PerformedExercise } from '../types/performed-exercise'

// Ne garde que ce qui a été fait : une série à zéro répétition a été passée.
export const getPerformedExercises = (exercises: ExerciseLogEntry[]): PerformedExercise[] =>
  exercises
    .map(({ libraryExerciseId, name, sets, note }, index) => ({
      index,
      exerciseId: libraryExerciseId,
      name: getExerciseName(libraryExerciseId, name),
      sets: sets.filter(({ reps }) => reps > 0),
      note,
    }))
    .filter(({ sets }) => sets.length > 0)
