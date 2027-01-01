import { getLibraryExercise } from '../hooks/use-exercise-library'
import { getEquipmentLabel } from './get-equipment-label'
import { getMuscleLabel } from './get-muscle-label'

// « Dos, poulie ». `undefined` pour un exercice sorti de la bibliothèque.
export const formatExerciseMeta = (libraryExerciseId: string): string | undefined => {
  const exercise = getLibraryExercise(libraryExerciseId)

  return (
    exercise &&
    `${getMuscleLabel(exercise.muscleGroup)}, ${getEquipmentLabel(exercise.equipment).toLowerCase()}`
  )
}
