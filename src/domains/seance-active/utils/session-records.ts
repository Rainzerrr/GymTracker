import type { ExercisePerformance } from '@domains/progression/utils/build-exercise-performance-index'
import { computeE1rm } from '@domains/progression/utils/compute-e1rm'
import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import { isBodyweightEquipment } from '@domains/seances/utils/is-bodyweight-equipment'
import type { ExerciseLogEntry } from '../types/exercise-log-entry'

export type SessionRecord = {
  libraryExerciseId: string
  name: string
  isBodyweight: boolean
  value: number
}

// Exercices dont la meilleure série dépasse tout l'historique. Une première fois n'est pas un record.
export const findSessionRecords = (
  exercises: ExerciseLogEntry[],
  previousPerformances: Map<string, ExercisePerformance>,
): SessionRecord[] =>
  exercises.flatMap(({ libraryExerciseId, name, sets }) => {
    const points = previousPerformances.get(libraryExerciseId)?.points ?? []
    const value = Math.max(0, ...sets.map((set) => computeE1rm(set.weight, set.reps)))
    const isRecord = points.length > 0 && points.every((point) => value > point.value)

    return isRecord
      ? [
          {
            libraryExerciseId,
            name,
            isBodyweight: isBodyweightEquipment(
              getLibraryExercise(libraryExerciseId)?.equipment ?? '',
            ),
            value,
          },
        ]
      : []
  })
