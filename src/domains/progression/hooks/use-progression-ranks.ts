import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { MUSCLE_GROUPS } from '@domains/seances/types/muscle-group'
import type { MuscleGroup } from '@domains/seances/types/muscle-group'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { useBodyWeight } from '@domains/profil/hooks/use-body-weight'
import { buildExercisePerformanceIndex } from '../utils/build-exercise-performance-index'
import { computeExerciseRank, rankFromScore } from '../utils/compute-rank'
import { getMuscleGroupLabel } from '../utils/muscle-label'
import { describeRankUp } from '../utils/describe-rank-up'
import { sortByRank } from '../utils/sort-by-rank'
import type { RankedItem } from '../types/ranked-item'

// Le rang d'un muscle reflète ses meilleurs exercices, pas une moyenne tirée vers le bas
const TOP_EXERCISES_PER_MUSCLE = 3

type ScoredExercise = { exerciseId: string; muscleGroup: MuscleGroup; score: number }

const rankMuscle = (muscleGroup: MuscleGroup, scored: ScoredExercise[]): RankedItem[] => {
  const best = scored
    .filter((exercise) => exercise.muscleGroup === muscleGroup)
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_EXERCISES_PER_MUSCLE)

  if (best.length === 0) {
    return []
  }

  const averageScore = best.reduce((total, { score }) => total + score, 0) / best.length

  return [
    {
      id: muscleGroup,
      name: getMuscleGroupLabel(muscleGroup),
      illustrationExerciseId: best[0].exerciseId,
      ...rankFromScore(averageScore),
      score: averageScore,
    },
  ]
}

export const useProgressionRanks = () => {
  const { sessionLog } = useSessionLog()
  const { bodyWeightKg } = useBodyWeight()
  const index = buildExercisePerformanceIndex(sessionLog)

  const ranked = Array.from(index.values()).flatMap((performance) => {
    const { exerciseId, name, muscleGroup, points } = performance
    const bestSets = points.map((point) => point.bestSet)
    const rank = computeExerciseRank(exerciseId, bestSets, bodyWeightKg)

    return rank ? [{ exerciseId, name: getExerciseName(exerciseId, name), muscleGroup, rank }] : []
  })

  const exercises: RankedItem[] = ranked.map(({ exerciseId, name, rank }) => ({
    id: exerciseId,
    name,
    illustrationExerciseId: exerciseId,
    tier: rank.tier,
    subLevel: rank.subLevel,
    progressPercent: rank.progressPercent,
    nextRankTarget: rank.nextRankTarget,
    bestMeasure: rank.bestMeasure,
    tierTargets: rank.tierTargets,
    score: rank.score,
    ...describeRankUp(exerciseId, rank, bodyWeightKg),
  }))

  const scored = ranked.map(({ exerciseId, muscleGroup, rank }) => ({
    exerciseId,
    muscleGroup,
    score: rank.score,
  }))
  const muscles = MUSCLE_GROUPS.flatMap((muscleGroup) => rankMuscle(muscleGroup, scored))

  const overallScore = muscles.reduce((total, { score }) => total + score, 0) / muscles.length

  return {
    exercises: sortByRank(exercises),
    muscles: sortByRank(muscles),
    overall: muscles.length > 0 ? { ...rankFromScore(overallScore), score: overallScore } : null,
  }
}
