import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import { getWeightIncrement } from '@domains/seances/utils/get-weight-increment'
import { isBodyweightEquipment } from '@domains/seances/utils/is-bodyweight-equipment'

// Comment régler une série : au poids du corps, la charge ne s'affiche que si elle était lestée.
export const getSetFormat = (exerciseId: string, set: SetLogEntry) => {
  const exercise = getLibraryExercise(exerciseId)
  const equipment = exercise?.equipment ?? ''

  return {
    isBodyweight: isBodyweightEquipment(equipment) && set.weight === 0,
    weightIncrement: getWeightIncrement(equipment, exercise?.muscleGroup),
  }
}
