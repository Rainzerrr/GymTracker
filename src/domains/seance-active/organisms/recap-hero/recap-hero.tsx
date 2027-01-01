import { useTranslation } from 'react-i18next'
import { getTierLabel } from '@domains/progression/utils/get-tier-label'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { Athlete } from '@shared/atoms/athlete'
import { FloatingStat } from '@shared/molecules/floating-stat'
import { formatNumber } from '@shared/utils/number/format-number'
import type { TierUp } from '../../utils/find-tier-ups'
import type { SessionRecord } from '../../utils/session-records'
import './recap-hero.scss'

type RecapHeroProps = {
  imageUrl: string
  record?: SessionRecord
  tierUp?: TierUp
  xpGained: number
}

export const RecapHero = ({ imageUrl, record, tierUp, xpGained }: RecapHeroProps) => {
  const { t } = useTranslation('seanceActive')
  const recordValue = formatNumber(record?.value ?? 0, 1)

  return (
    <div className="recap-hero">
      <div className="recap-hero__visual">
        <Athlete src={imageUrl} />
      </div>
      <div className="recap-hero__stats">
        {record && (
          <FloatingStat
            icon="medal"
            tone="accent"
            value={record.isBodyweight ? recordValue : t('recap.kilograms', { value: recordValue })}
            label={t(record.isBodyweight ? 'recap.bestReps' : 'recap.e1rm')}
          />
        )}
        {!record && tierUp && (
          <FloatingStat
            icon="medal"
            tone={tierUp.tier}
            value={getTierLabel(tierUp.tier)}
            label={getExerciseName(tierUp.libraryExerciseId, tierUp.name)}
          />
        )}
        <FloatingStat icon="chart" value={`+${formatNumber(xpGained)}`} label={t('recap.xp')} />
      </div>
    </div>
  )
}
