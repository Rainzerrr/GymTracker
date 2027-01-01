import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { ProgressRing } from '@shared/atoms/progress-ring'
import type { MuscleVolume } from '../../types/volume-status'
import { formatSets } from '../../utils/format-sets'
import { getMuscleLabel } from '../../utils/muscle-label'
import { getVolumeProgress } from '../../utils/sort-by-volume-progress'
import './volume-row.scss'

type VolumeRowProps = {
  volume: MuscleVolume
  onClick: () => void
}

export const VolumeRow = ({ volume, onClick }: VolumeRowProps) => {
  const { t } = useTranslation('progression')
  const sets = t('volume.setsOfTarget', {
    sets: formatSets(volume.effectiveSets),
    count: volume.targetSets,
  })

  return (
    <button type="button" className="volume-row" onClick={onClick}>
      <ProgressRing progress={getVolumeProgress(volume)} size="sm" />
      <span className="volume-row__name">{getMuscleLabel(volume.muscle)}</span>
      <span className="volume-row__sets">{sets}</span>
      <span className="volume-row__arrow">
        <Icon name="right" size="sm" />
      </span>
    </button>
  )
}
