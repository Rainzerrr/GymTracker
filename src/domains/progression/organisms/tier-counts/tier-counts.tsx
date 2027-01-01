import { useTranslation } from 'react-i18next'
import { InfoChip } from '../../atoms/info-chip'
import { TierDot } from '../../atoms/tier-dot'
import type { TierCount } from '../../types/ranked-item'
import { getTierLabel } from '../../utils/get-tier-label'
import './tier-counts.scss'

type TierCountsProps = {
  counts: TierCount[]
}

export const TierCounts = ({ counts }: TierCountsProps) => {
  const { t } = useTranslation('progression')

  return (
    <ul className="tier-counts">
      {counts.map(({ tier, count }) => (
        <li key={tier}>
          <InfoChip
            label={t('ranks.tierCount', { tier: getTierLabel(tier), count })}
            leading={<TierDot tier={tier} size="sm" />}
          />
        </li>
      ))}
    </ul>
  )
}
