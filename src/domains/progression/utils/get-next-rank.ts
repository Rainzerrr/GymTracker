import { TIERS } from '../types/tier'
import type { Tier, TierSubLevel } from '../types/tier'

const LAST_SUB_LEVEL: TierSubLevel = 3

// Or II → Or III → Platine I. `null` au sommet de l'échelle.
export const getNextRank = (
  tier: Tier,
  subLevel: TierSubLevel,
): { tier: Tier; subLevel: TierSubLevel } | null => {
  if (subLevel < LAST_SUB_LEVEL) {
    return { tier, subLevel: (subLevel + 1) as TierSubLevel }
  }

  const nextTier = TIERS[TIERS.indexOf(tier) + 1]

  return nextTier ? { tier: nextTier, subLevel: 1 } : null
}
