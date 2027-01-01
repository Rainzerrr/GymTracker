import { STANDARDS_REFERENCE_BODY_WEIGHT_KG } from '../data/strength-standards'
import type { NextRankTarget, RankMeasure } from '../types/ranked-item'
import type { StandardLevels, StrengthStandard } from '../types/strength-standard'

export type ExerciseSetPoint = {
  weight: number
  reps: number
}

export const STEPS_PER_TIER = 3
// En dessous de la moitié du niveau « Débutant », on reste en début de Bronze I
const ENTRY_RATIO = 0.5
export const EPLEY_DIVISOR = 30

/**
 * 13 bornes pour 12 paliers : Bronze démarre sous le niveau « Débutant », Argent au « Novice »,
 * Or à l'« Intermédiaire », Platine à l'« Avancé », et Platine III est acquis au niveau « Élite ».
 * Chaque tier est divisé en 3 paliers égaux.
 */
export const buildThresholds = (standard: StrengthStandard, bodyWeightKg: number): number[] => {
  const scaleFactor =
    standard.kind === 'load' ? bodyWeightKg / STANDARDS_REFERENCE_BODY_WEIGHT_KG : 1
  const [beginner, novice, intermediate, advanced, elite] = standard.levels.map(
    (level) => level * scaleFactor,
  ) as StandardLevels
  const anchors = [beginner * ENTRY_RATIO, novice, intermediate, advanced, elite]

  return anchors.flatMap((anchor, index) => {
    const next = anchors[index + 1]

    if (next === undefined) {
      return [anchor]
    }

    return Array.from(
      { length: STEPS_PER_TIER },
      (_unused, step) => anchor + ((next - anchor) * step) / STEPS_PER_TIER,
    )
  })
}

export const computeMetric = (
  standard: StrengthStandard,
  set: ExerciseSetPoint,
  bodyWeightKg: number,
): number => {
  if (standard.kind === 'reps') {
    return set.reps
  }

  const totalLoad = standard.bodyweightShare * bodyWeightKg + set.weight * standard.handMultiplier

  return totalLoad * (1 + set.reps / EPLEY_DIVISOR)
}

const roundToTenth = (value: number) => Math.round(value * 10) / 10

// Traduit une borne de l'échelle dans l'unité où l'exercice se pratique.
export const toRankMeasure = (
  standard: StrengthStandard,
  bestSet: ExerciseSetPoint,
  metric: number,
  bodyWeightKg: number,
): RankMeasure => {
  if (standard.kind === 'reps') {
    return { value: Math.ceil(metric), unit: standard.unit }
  }

  const bodyLoad = standard.bodyweightShare * bodyWeightKg

  // Sans charge ajoutée sur un exercice au poids de corps, l'objectif se lit en répétitions
  if (bodyLoad > 0 && bestSet.weight === 0) {
    return { value: Math.ceil(EPLEY_DIVISOR * (metric / bodyLoad - 1)), unit: 'reps' }
  }

  return {
    value: roundToTenth(metric),
    unit: 'kg',
    perHand: standard.handMultiplier === 2 ? roundToTenth(metric / 2) : undefined,
    includesBodyweight: bodyLoad > 0,
  }
}

export const buildNextRankTarget = (
  standard: StrengthStandard,
  bestSet: ExerciseSetPoint,
  bestMetric: number,
  targetMetric: number,
  bodyWeightKg: number,
): NextRankTarget => {
  const target = toRankMeasure(standard, bestSet, targetMetric, bodyWeightKg)

  if (target.unit === 'kg') {
    return { ...target, remaining: roundToTenth(Math.max(0, targetMetric - bestMetric)) }
  }

  const remaining =
    standard.kind === 'reps' ? Math.ceil(targetMetric - bestMetric) : target.value - bestSet.reps

  return { ...target, remaining: Math.max(1, remaining) }
}
