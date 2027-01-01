import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SettingRow } from '../../molecules/setting-row'
import { SettingToggleRow } from '../../molecules/setting-toggle-row'
import { SettingsSection } from '../../molecules/settings-section'
import { PostureStepsSheet } from '../posture-steps-sheet'

type SettingsPostureProps = {
  isEnabled: boolean
  steps: string[]
  onEnabledChange: (isEnabled: boolean) => void
  onStepsChange: (steps: string[]) => void
  onResetSteps: () => void
}

export const SettingsPosture = ({
  isEnabled,
  steps,
  onEnabledChange,
  onStepsChange,
  onResetSteps,
}: SettingsPostureProps) => {
  const { t } = useTranslation('reglages')
  const [isEditing, setIsEditing] = useState(false)

  return (
    <SettingsSection title={t('posture.label')}>
      <SettingToggleRow title={t('posture.enabled')} isOn={isEnabled} onChange={onEnabledChange} />
      <SettingRow
        title={t('posture.stepsLabel')}
        subtitle={t('posture.stepsCount', { count: steps.length })}
        onOpen={() => setIsEditing(true)}
      />
      {isEditing && (
        <PostureStepsSheet
          steps={steps}
          onChange={onStepsChange}
          onReset={onResetSteps}
          onClose={() => setIsEditing(false)}
        />
      )}
    </SettingsSection>
  )
}
