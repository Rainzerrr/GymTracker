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

export type RankedItem = {
  id: string
  name: string
  // Exercice qui illustre la ligne : lui-même, ou le meilleur du muscle
  illustrationExerciseId: string
  tier: Tier
  subLevel: TierSubLevel
  progressPercent: number
  // Connus pour un exercice seulement : le rang d'un muscle est une moyenne
  nextRankTarget?: NextRankTarget | null
  bestMeasure?: RankMeasure
  tierTargets?: RankMeasure[]
}

export type TierCount = {
  tier: Tier
  count: number
}
