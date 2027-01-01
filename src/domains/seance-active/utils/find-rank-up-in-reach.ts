import { STRENGTH_STANDARDS } from '@domains/progression/data/strength-standards'
import { buildRankUpSets } from '@domains/progression/utils/build-rank-up-sets'
import { computeExerciseRank } from '@domains/progression/utils/compute-rank'
import { getNextRank } from '@domains/progression/utils/get-next-rank'
import { getRankLabel } from '@domains/progression/utils/get-rank-label'

// Plus loin, ce n'est plus un encouragement mais une distraction.
const REACH_REPS = 3

type SetValues = { weight: number; reps: number }

type Attempt = {
  exerciseId: string
  // Meilleures séries connues, séance en cours comprise
  sets: SetValues[]
  draft: SetValues
  bodyWeightKg: number
}

// À la charge choisie, combien de reps débloquent le rang suivant ? `null` si c'est trop loin.
export const findRankUpInReach = ({ exerciseId, sets, draft, bodyWeightKg }: Attempt) => {
  const rank = computeExerciseRank(exerciseId, sets, bodyWeightKg)
  const next = rank && getNextRank(rank.tier, rank.subLevel)

  if (!next || rank.nextMetric === null) {
    return null
  }

  const [attempt] = buildRankUpSets({
    standard: STRENGTH_STANDARDS[exerciseId],
    bestSet: draft,
    targetMetric: rank.nextMetric,
    bodyWeightKg,
    weightIncrement: 1,
  })
  const isInReach = attempt?.weight === draft.weight && attempt.reps - draft.reps <= REACH_REPS

  return isInReach
    ? { ...next, label: getRankLabel(next.tier, next.subLevel), reps: attempt.reps }
    : null
}
