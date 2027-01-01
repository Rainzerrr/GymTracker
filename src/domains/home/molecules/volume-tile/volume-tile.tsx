import { useTranslation } from 'react-i18next'
import { ProgressRing } from '@shared/atoms/progress-ring'
import './volume-tile.scss'

type VolumeTileProps = {
  musclesOnTarget: number
  trackedMuscleCount: number
  onClick: () => void
}

export const VolumeTile = ({ musclesOnTarget, trackedMuscleCount, onClick }: VolumeTileProps) => {
  const { t } = useTranslation('home')
  const progress = trackedMuscleCount > 0 ? musclesOnTarget / trackedMuscleCount : 0
  const label = t('volume.description', { reached: musclesOnTarget, total: trackedMuscleCount })

  return (
    <button type="button" className="volume-tile" aria-label={label} onClick={onClick}>
      <ProgressRing progress={progress} size="sm" />
      <span className="volume-tile__text">
        <span className="volume-tile__value">
          {musclesOnTarget}
          <span className="volume-tile__total">/{trackedMuscleCount}</span>
        </span>
        <span className="volume-tile__label">{t('volume.muscles')}</span>
      </span>
    </button>
  )
}
