import { TIERS } from '../types/tier'
import type { Tier } from '../types/tier'
import type { RankMeasure, RankedItem } from '../types/ranked-item'

export type TierStepStatus = 'achieved' | 'current' | 'locked'

export type TierStep = {
  tier: Tier
  status: TierStepStatus
  // Performance à atteindre pour y entrer, quand elle se chiffre
  target?: RankMeasure
}

const getStatus = (tierIndex: number, currentIndex: number): TierStepStatus => {
  if (tierIndex === currentIndex) {
    return 'current'
  }

  return tierIndex < currentIndex ? 'achieved' : 'locked'
}

export const buildTierSteps = ({
  tier: currentTier,
  tierTargets,
}: Pick<RankedItem, 'tier' | 'tierTargets'>): TierStep[] =>
  TIERS.map((tier, index) => ({
    tier,
    status: getStatus(index, TIERS.indexOf(currentTier)),
    target: tierTargets?.[index],
  }))
