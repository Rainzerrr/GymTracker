import { useTranslation } from 'react-i18next'
import { RankPlate } from '../../atoms/rank-plate'
import type { RankedItem } from '../../types/ranked-item'
import { buildTierSteps } from '../../utils/build-tier-steps'
import type { TierStep } from '../../utils/build-tier-steps'
import { formatMeasure } from '../../utils/format-measure'
import { getTierLabel } from '../../utils/get-tier-label'
import './tier-steps.scss'

type TierStepsProps = {
  item: RankedItem
}

export const TierSteps = ({ item }: TierStepsProps) => {
  const { t } = useTranslation('progression')

  const getStatusLabel = ({ status, target }: TierStep) => {
    if (status === 'locked' && target) {
      return t('ranks.steps.from', { measure: formatMeasure(Math.ceil(target.value), target.unit) })
    }

    return t(`ranks.steps.${status}`, { subLevel: item.subLevel })
  }

  return (
    <ol className="tier-steps" aria-label={t('ranks.steps.label')}>
      {buildTierSteps(item).map((step) => (
        <li key={step.tier} className={`tier-steps__step tier-steps__step--${step.status}`}>
          <RankPlate tier={step.tier} subLevel={1} size="sm" />
          <span className="tier-steps__name">{getTierLabel(step.tier)}</span>
          <span className="tier-steps__status">{getStatusLabel(step)}</span>
        </li>
      ))}
    </ol>
  )
}
