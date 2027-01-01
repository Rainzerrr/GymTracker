import { STRENGTH_STANDARDS } from '../data/strength-standards'
import { TIERS } from '../types/tier'
import type { Tier, TierSubLevel } from '../types/tier'
import type { NextRankTarget, RankMeasure } from '../types/ranked-item'
import {
  STEPS_PER_TIER,
  buildNextRankTarget,
  buildThresholds,
  computeMetric,
  toRankMeasure,
} from './rank-standard'
import type { ExerciseSetPoint } from './rank-standard'

export type RankResult = {
  tier: Tier
  subLevel: TierSubLevel
  progressPercent: number
}

export type ExerciseRank = RankResult & {
  // Position continue sur l'échelle de 12 paliers (0 = début de Bronze I, 12 = Platine III atteint)
  score: number
  nextRankTarget: NextRankTarget | null
  // Meilleure performance retenue, dans l'unité de l'exercice
  bestMeasure: RankMeasure
  bestSet: ExerciseSetPoint
  bestMetric: number
  // Valeur à atteindre pour le palier suivant, `null` au sommet
  nextMetric: number | null
  // Ce qu'il faut atteindre pour entrer dans chaque tier, du bronze au platine
  tierTargets: RankMeasure[]
}

const TOTAL_STEPS = TIERS.length * STEPS_PER_TIER

export const rankFromScore = (score: number): RankResult => {
  const clamped = Math.max(0, Math.min(TOTAL_STEPS, score))
  const tierIndex = Math.min(TIERS.length - 1, Math.floor(clamped / STEPS_PER_TIER))
  const tierLocal = clamped - tierIndex * STEPS_PER_TIER
  const subLevel = Math.min(3, Math.floor(tierLocal) + 1) as TierSubLevel
  const progressPercent = Math.min(100, Math.round((tierLocal / STEPS_PER_TIER) * 100))

  return { tier: TIERS[tierIndex], subLevel, progressPercent }
}

const computeScore = (metric: number, thresholds: number[]): number => {
  if (metric <= thresholds[0]) {
    return 0
  }

  const last = thresholds.length - 1

  if (metric >= thresholds[last]) {
    return last
  }

  const stepIndex = thresholds.findIndex(
    (threshold, index) => metric < thresholds[index + 1] && metric >= threshold,
  )

  return (
    stepIndex +
    (metric - thresholds[stepIndex]) / (thresholds[stepIndex + 1] - thresholds[stepIndex])
  )
}

/**
 * Rang d'un exercice selon des standards de force absolus (poids total soulevé, mis à
 * l'échelle du poids de corps), et non selon la première performance de l'utilisateur.
 * Renvoie null si l'exercice n'a pas de standard.
 */
export const computeExerciseRank = (
  exerciseId: string,
  sets: ExerciseSetPoint[],
  bodyWeightKg: number,
): ExerciseRank | null => {
  const standard = STRENGTH_STANDARDS[exerciseId]
  const validSets = sets.filter((set) => set.reps > 0)

  if (!standard || validSets.length === 0) {
    return null
  }

  const thresholds = buildThresholds(standard, bodyWeightKg)

  const scored = validSets.map((set) => ({
    set,
    metric: computeMetric(standard, set, bodyWeightKg),
  }))
  const best = scored.reduce((currentBest, candidate) =>
    candidate.metric > currentBest.metric ? candidate : currentBest,
  )

  const score = computeScore(best.metric, thresholds)
  const isMaxed = score >= TOTAL_STEPS
  const nextMetric = isMaxed ? null : thresholds[Math.floor(score) + 1]
  const nextRankTarget =
    nextMetric === null
      ? null
      : buildNextRankTarget(standard, best.set, best.metric, nextMetric, bodyWeightKg)

  const toMeasure = (metric: number) => toRankMeasure(standard, best.set, metric, bodyWeightKg)
  const bestMeasure = toMeasure(best.metric)

  return {
    ...rankFromScore(score),
    score,
    nextRankTarget,
    nextMetric,
    bestSet: best.set,
    bestMetric: best.metric,
    bestMeasure: bestMeasure.unit === 'kg' ? bestMeasure : { ...bestMeasure, value: best.set.reps },
    tierTargets: TIERS.map((_tier, index) => toMeasure(thresholds[index * STEPS_PER_TIER])),
  }
}
