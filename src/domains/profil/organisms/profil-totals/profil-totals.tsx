import { useTranslation } from 'react-i18next'
import { StatTile } from '@shared/molecules/stat-tile'
import { formatNumber } from '@shared/utils/number/format-number'
import { formatTrainingDuration } from '../../utils/format-training-duration'
import './profil-totals.scss'

type ProfilTotalsProps = {
  sessionCount: number
  minutesTrained: number
  setCount: number
  streakCount: number
}

export const ProfilTotals = ({
  sessionCount,
  minutesTrained,
  setCount,
  streakCount,
}: ProfilTotalsProps) => {
  const { t } = useTranslation('profil')

  return (
    <div className="profil-totals">
      <StatTile
        value={formatNumber(sessionCount)}
        label={t('totals.sessions', { count: sessionCount })}
      />
      <StatTile value={formatTrainingDuration(minutesTrained)} label={t('totals.duration')} />
      <StatTile value={formatNumber(setCount)} label={t('totals.sets', { count: setCount })} />
      <StatTile value={formatNumber(streakCount)} label={t('totals.streak')} />
    </div>
  )
}
