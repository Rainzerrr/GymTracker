import type { Tier } from '../../types/tier'
import './tier-dot.scss'

type TierDotProps = {
  tier: Tier
  size?: 'sm' | 'md'
}

// Pastille de couleur, toujours à côté du nom du tier.
export const TierDot = ({ tier, size = 'md' }: TierDotProps) => (
  <span className={`tier-dot tier-dot--${tier} tier-dot--${size}`} aria-hidden="true" />
)
