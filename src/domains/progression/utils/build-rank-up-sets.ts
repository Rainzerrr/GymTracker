import type { RankUpSet } from '../types/ranked-item'
import type { StrengthStandard } from '../types/strength-standard'
import { EPLEY_DIVISOR } from './rank-standard'

// Au-delà, ajouter des reps à la même charge ne mesure plus la force : mieux vaut charger.
const MAX_EXTRA_REPS = 5
const MAX_REPS = 20
const HEAVIER_REPS = [10, 8, 6, 5]
const MAX_OPTIONS = 3

type RankUpGoal = {
  standard: StrengthStandard
  bestSet: RankUpSet
  targetMetric: number
  bodyWeightKg: number
  weightIncrement: number
}

const findRepsAtSameWeight = ({
  standard,
  bestSet,
  targetMetric,
  bodyWeightKg,
}: RankUpGoal): number => {
  if (standard.kind === 'reps') {
    return Math.ceil(targetMetric)
  }

  const load = standard.bodyweightShare * bodyWeightKg + bestSet.weight * standard.handMultiplier

  return Math.max(1, Math.ceil(EPLEY_DIVISOR * (targetMetric / load - 1)))
}

const findWeight = (goal: RankUpGoal, reps: number): number => {
  const { standard, targetMetric, bodyWeightKg, weightIncrement } = goal

  if (standard.kind === 'reps') {
    return 0
  }

  const load = targetMetric / (1 + reps / EPLEY_DIVISOR) - standard.bodyweightShare * bodyWeightKg

  return Math.ceil(load / standard.handMultiplier / weightIncrement) * weightIncrement
}

/**
 * Séries à viser pour passer au palier suivant : une seule suffit. D'abord la même charge avec
 * quelques reps de plus, puis plus lourd en moins de reps.
 */
export const buildRankUpSets = (goal: RankUpGoal): RankUpSet[] => {
  const { standard, bestSet } = goal
  const reps = findRepsAtSameWeight(goal)
  const sameWeight = { weight: bestSet.weight, reps }

  // Sans charge, il n'y a que les reps qui comptent.
  if (standard.kind === 'reps' || bestSet.weight === 0) {
    return [sameWeight]
  }

  const isWithinReach = reps <= MAX_REPS && reps - bestSet.reps <= MAX_EXTRA_REPS
  const heavier = HEAVIER_REPS.map((heavierReps) => ({
    weight: findWeight(goal, heavierReps),
    reps: heavierReps,
  })).filter(({ weight }) => weight > bestSet.weight)

  return [...(isWithinReach ? [sameWeight] : []), ...heavier].slice(0, MAX_OPTIONS)
}
