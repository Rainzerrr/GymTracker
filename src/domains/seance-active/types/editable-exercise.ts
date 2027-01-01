import type { ExerciseLogEntry } from './exercise-log-entry'
import type { SetLogEntry } from './set-log-entry'

// Exercice en cours de correction dans le journal : mêmes données que le log, mais un exercice
// inconnu de la bibliothèque (donc sans groupe musculaire) reste affichable.
export type EditableExercise = Omit<ExerciseLogEntry, 'muscleGroup' | 'sets'> & {
  muscleGroup: ExerciseLogEntry['muscleGroup'] | undefined
  isBodyweight: boolean
  sets: SetLogEntry[]
}
