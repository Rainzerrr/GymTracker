import type { Tier, TierSubLevel } from '../types/tier'
import { getSubLevelRoman } from './get-sub-level-roman'
import { getTierLabel } from './get-tier-label'

// « Or II »
export const getRankLabel = (tier: Tier, subLevel: TierSubLevel): string =>
  `${getTierLabel(tier)} ${getSubLevelRoman(subLevel)}`
