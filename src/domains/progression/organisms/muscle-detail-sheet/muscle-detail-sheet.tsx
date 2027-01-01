import { useTranslation } from 'react-i18next'
import { Panel } from '@shared/atoms/panel'
import { ProgressBar } from '@shared/atoms/progress-bar'
import { StatTile } from '@shared/molecules/stat-tile'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { MuscleRankRow } from '../../blocks/muscle-rank-row'
import { INDIRECT_SET_WEIGHT } from '../../data/muscle-config'
import { formatSets } from '../../utils/format-sets'
import { getMuscleLabel } from '../../utils/muscle-label'
import { getVolumeProgress } from '../../utils/sort-by-volume-progress'
import { MuscleContributions } from './muscle-contributions'
import type { MuscleDetailSheetProps } from './muscle-detail-sheet.types'
import './muscle-detail-sheet.scss'

export const MuscleDetailSheet = ({ volume, onClose }: MuscleDetailSheetProps) => {
  const { t } = useTranslation('progression')
  const { muscle, status, directSets, indirectSets, effectiveSets, targetSets } = volume
  const hasContributions = volume.contributions.length > 0

  return (
    <BottomSheet
      title={getMuscleLabel(muscle)}
      subtitle={t(`volume.status.${status}`)}
      onClose={onClose}
    >
      <Panel variant="solid">
        <p className="muscle-detail-sheet__figures">
          <span className="muscle-detail-sheet__value">{formatSets(effectiveSets)}</span>
          <span className="muscle-detail-sheet__target">
            {t('volume.detail.target', { count: targetSets })}
          </span>
        </p>
        <ProgressBar
          label={t('volume.detail.progressLabel')}
          progress={getVolumeProgress(volume)}
        />
      </Panel>
      <div className="muscle-detail-sheet__split">
        <StatTile
          value={formatSets(directSets)}
          label={t('volume.detail.direct', { count: directSets })}
        />
        <StatTile
          value={formatSets(indirectSets)}
          label={t('volume.detail.indirect', { count: indirectSets })}
        />
      </div>
      {hasContributions ? (
        <MuscleContributions contributions={volume.contributions} />
      ) : (
        <p className="muscle-detail-sheet__note">{t('volume.detail.empty')}</p>
      )}
      <MuscleRankRow muscle={muscle} />
      <p className="muscle-detail-sheet__note">
        {t('volume.detail.note', { weight: formatSets(INDIRECT_SET_WEIGHT) })}
      </p>
    </BottomSheet>
  )
}
