import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import { getWeightIncrement } from '@domains/seances/utils/get-weight-increment'
import { STRENGTH_STANDARDS } from '../data/strength-standards'
import type { RankedItem } from '../types/ranked-item'
import { buildRankUpSets } from './build-rank-up-sets'
import type { ExerciseRank } from './compute-rank'

// Ce qu'il faut faire, concrètement, pour passer au palier suivant. Vide au sommet.
export const describeRankUp = (
  exerciseId: string,
  { bestSet, bestMetric, nextMetric }: ExerciseRank,
  bodyWeightKg: number,
): Pick<RankedItem, 'rankUpSets' | 'rankUpGap'> => {
  if (nextMetric === null) {
    return {}
  }

  const exercise = getLibraryExercise(exerciseId)

  return {
    rankUpGap: nextMetric / bestMetric - 1,
    rankUpSets: buildRankUpSets({
      standard: STRENGTH_STANDARDS[exerciseId],
      bestSet,
      targetMetric: nextMetric,
      bodyWeightKg,
      weightIncrement: getWeightIncrement(exercise?.equipment ?? '', exercise?.muscleGroup),
    }),
  }
}
