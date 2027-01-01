import type { MeasureUnit } from './measure'
import type { Tier, TierSubLevel } from './tier'

export type RankCategory = 'exercises' | 'muscles'

export type RankMeasure = {
  value: number
  unit: MeasureUnit
  // Pour les exercices à deux haltères : charge à tenir dans chaque main
  perHand?: number
  // Charge totale qui inclut le poids de corps (tractions lestées, dips, pompes…)
  includesBodyweight?: boolean
}

export type NextRankTarget = RankMeasure & { remaining: number }

// Une série concrète à faire, telle qu'on la saisit pendant la séance
export type RankUpSet = { weight: number; reps: number }

export type RankedItem = {
  id: string
  name: string
  // Exercice qui illustre la ligne : lui-même, ou le meilleur du muscle
  illustrationExerciseId: string
  tier: Tier
  subLevel: TierSubLevel
  progressPercent: number
  // Position continue sur toute l'échelle, du début de Bronze I (0) à Platine III (12)
  score: number
  // Connus pour un exercice seulement : le rang d'un muscle est une moyenne
  nextRankTarget?: NextRankTarget | null
  bestMeasure?: RankMeasure
  tierTargets?: RankMeasure[]
  // Séries qui suffisent, chacune, à passer au palier suivant. La plus accessible d'abord.
  rankUpSets?: RankUpSet[]
  // Force à gagner pour y arriver, en proportion de la meilleure série (0,03 = 3 %)
  rankUpGap?: number
}

export type TierCount = {
  tier: Tier
  count: number
}
