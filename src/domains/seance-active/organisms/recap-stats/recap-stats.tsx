import { useTranslation } from 'react-i18next'
import { StatTile } from '@shared/molecules/stat-tile'
import { formatNumber } from '@shared/utils/number/format-number'
import './recap-stats.scss'

type RecapStatsProps = {
  durationMinutes: number
  setCount: number
  liftedKilograms: number
  streakSessions: number
}

export const RecapStats = ({
  durationMinutes,
  setCount,
  liftedKilograms,
  streakSessions,
}: RecapStatsProps) => {
  const { t } = useTranslation('seanceActive')

  return (
    <div className="recap-stats">
      <StatTile value={String(durationMinutes)} label={t('stats.minutes')} />
      <StatTile value={String(setCount)} label={t('stats.sets', { count: setCount })} />
      {liftedKilograms > 0 && (
        <StatTile value={formatNumber(liftedKilograms)} label={t('stats.lifted')} />
      )}
      <StatTile value={String(streakSessions)} label={t('stats.streak')} />
    </div>
  )
}
