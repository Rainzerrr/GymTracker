import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Muscle } from '@domains/seances/types/muscle'
import { SettingRow } from '../../molecules/setting-row'
import { SettingsSection } from '../../molecules/settings-section'
import { summarizeVolumeTargets } from '../../utils/summarize-volume-targets'
import { VolumeTargetsSheet } from '../volume-targets-sheet'

type SettingsVolumeProps = {
  targets: Record<Muscle, number>
  hasCustomTargets: boolean
  onTargetChange: (muscle: Muscle, sets: number) => void
  onReset: () => void
}

export const SettingsVolume = ({
  targets,
  hasCustomTargets,
  onTargetChange,
  onReset,
}: SettingsVolumeProps) => {
  const { t } = useTranslation('reglages')
  const [isEditing, setIsEditing] = useState(false)
  const { kind, ...amounts } = summarizeVolumeTargets(targets)

  return (
    <SettingsSection title={t('volume.label')}>
      <SettingRow
        title={t('volume.setsPerMuscle')}
        subtitle={t(`volume.summary.${kind}`, amounts)}
        onOpen={() => setIsEditing(true)}
      />
      {isEditing && (
        <VolumeTargetsSheet
          targets={targets}
          hasCustomTargets={hasCustomTargets}
          onTargetChange={onTargetChange}
          onReset={onReset}
          onClose={() => setIsEditing(false)}
        />
      )}
    </SettingsSection>
  )
}
