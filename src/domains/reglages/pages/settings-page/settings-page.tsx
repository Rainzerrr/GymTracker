import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { usePostureRoutine } from '@domains/home/hooks/use-posture-routine'
import { useVolumeTargets } from '@domains/progression/hooks/use-volume-targets'
import { useSampleData } from '@domains/sample-data/hooks/use-sample-data'
import { SettingsSampleData } from '@domains/sample-data/organisms/settings-sample-data'
import { BackHeader } from '@shared/molecules/back-header'
import { PageTemplate } from '@shared/templates/page-template'
import { useToday } from '@shared/hooks/use-today'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { useAppSettings } from '../../hooks/use-app-settings'
import { useResetAllData } from '../../hooks/use-reset-all-data'
import { SettingsLanguage } from '../../organisms/settings-language'
import { SettingsPosture } from '../../organisms/settings-posture'
import { SettingsResetData } from '../../organisms/settings-reset-data'
import { SettingsRest } from '../../organisms/settings-rest'
import { SettingsSession } from '../../organisms/settings-session'
import { SettingsVolume } from '../../organisms/settings-volume'

export const SettingsPage = () => {
  const { t } = useTranslation('reglages')
  const navigate = useNavigate()
  const { settings, updateSettings } = useAppSettings()
  const volume = useVolumeTargets()
  const posture = usePostureRoutine(toLocalDateKey(useToday()))
  const { resetAllData } = useResetAllData()
  const sample = useSampleData()
  // Tout effacer pendant l’essai emporterait aussi les vraies données mises de côté.
  const canResetData = !sample.isActive

  return (
    <PageTemplate header={<BackHeader title={t('title')} onBack={() => navigate('/profil')} />}>
      <SettingsSession settings={settings} onChange={updateSettings} />
      <SettingsRest
        defaultRest={settings.defaultRest}
        onChange={(defaultRest) => updateSettings({ defaultRest })}
      />
      <SettingsPosture
        isEnabled={settings.postureRoutineEnabled}
        steps={posture.steps}
        onEnabledChange={(postureRoutineEnabled) => updateSettings({ postureRoutineEnabled })}
        onStepsChange={posture.setSteps}
        onResetSteps={posture.resetSteps}
      />
      <SettingsVolume
        targets={volume.targets}
        hasCustomTargets={volume.hasCustomTargets}
        onTargetChange={volume.setTarget}
        onReset={volume.resetTargets}
      />
      <SettingsLanguage
        language={settings.language}
        onChange={(language) => updateSettings({ language })}
      />
      <SettingsSampleData
        isActive={sample.isActive}
        onLoad={() => void sample.loadSample()}
        onRestore={sample.restoreData}
      />
      {canResetData && <SettingsResetData onReset={resetAllData} />}
    </PageTemplate>
  )
}
