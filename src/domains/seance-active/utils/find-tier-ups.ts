import type { ExercisePerformance } from '@domains/progression/utils/build-exercise-performance-index'
import { computeExerciseRank } from '@domains/progression/utils/compute-rank'
import { TIERS } from '@domains/progression/types/tier'
import type { Tier } from '@domains/progression/types/tier'
import type { ExerciseLogEntry } from '../types/exercise-log-entry'

export type TierUp = { libraryExerciseId: string; name: string; tier: Tier }

type Performances = Map<string, ExercisePerformance>

// Exercices passés au palier supérieur grâce à cette séance.
export const findTierUps = (
  exercises: ExerciseLogEntry[],
  before: Performances,
  after: Performances,
  bodyWeightKg: number,
): TierUp[] => {
  const rankIn = (performances: Performances, exerciseId: string) => {
    const points = performances.get(exerciseId)?.points ?? []

    return points.length > 0
      ? computeExerciseRank(
          exerciseId,
          points.map(({ bestSet }) => bestSet),
          bodyWeightKg,
        )
      : null
  }

  return exercises.flatMap(({ libraryExerciseId, name }) => {
    const previous = rankIn(before, libraryExerciseId)
    const current = rankIn(after, libraryExerciseId)
    const hasClimbed =
      previous && current && TIERS.indexOf(current.tier) > TIERS.indexOf(previous.tier)

    return hasClimbed ? [{ libraryExerciseId, name, tier: current.tier }] : []
  })
}
