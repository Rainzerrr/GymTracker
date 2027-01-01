import type { ExerciseLogEntry } from '@domains/seance-active/types/exercise-log-entry'

// Kilos chargés, toutes séries confondues. Le poids du corps n'en fait pas partie.
export const computeLiftedKilograms = (exercises: ExerciseLogEntry[]): number =>
  Math.round(
    exercises
      .flatMap(({ sets }) => sets)
      .reduce((total, { weight, reps }) => total + weight * reps, 0),
  )
