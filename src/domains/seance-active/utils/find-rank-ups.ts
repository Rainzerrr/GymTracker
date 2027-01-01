import type { ExercisePerformance } from '@domains/progression/utils/build-exercise-performance-index'
import { computeExerciseRank } from '@domains/progression/utils/compute-rank'
import type { Tier, TierSubLevel } from '@domains/progression/types/tier'
import { TIERS } from '@domains/progression/types/tier'
import type { ExerciseLogEntry } from '../types/exercise-log-entry'

type Rank = { tier: Tier; subLevel: TierSubLevel }

export type RankUp = { libraryExerciseId: string; name: string; from: Rank; to: Rank }

type Performances = Map<string, ExercisePerformance>

const getPosition = ({ tier, subLevel }: Rank) => TIERS.indexOf(tier) * 3 + subLevel

// Exercices passés au palier supérieur grâce à cette séance, le plus haut rang d'abord.
export const findRankUps = (
  exercises: ExerciseLogEntry[],
  before: Performances,
  after: Performances,
  bodyWeightKg: number,
): RankUp[] => {
  const rankIn = (performances: Performances, exerciseId: string) =>
    computeExerciseRank(
      exerciseId,
      (performances.get(exerciseId)?.points ?? []).map(({ bestSet }) => bestSet),
      bodyWeightKg,
    )

  return exercises
    .flatMap(({ libraryExerciseId, name }) => {
      const from = rankIn(before, libraryExerciseId)
      const to = rankIn(after, libraryExerciseId)
      const hasClimbed = from && to && getPosition(to) > getPosition(from)

      return hasClimbed ? [{ libraryExerciseId, name, from, to }] : []
    })
    .sort((a, b) => getPosition(b.to) - getPosition(a.to))
}
