import { useTranslation } from 'react-i18next'
import { SettingToggleRow } from '../../molecules/setting-toggle-row'
import { SettingsSection } from '../../molecules/settings-section'
import type { AppSettings } from '../../types/app-settings'

type SettingsSessionProps = {
  settings: AppSettings
  onChange: (patch: Partial<AppSettings>) => void
}

export const SettingsSession = ({ settings, onChange }: SettingsSessionProps) => {
  const { t } = useTranslation('reglages')

  return (
    <SettingsSection title={t('session.label')}>
      <SettingToggleRow
        title={t('session.autoStartRest')}
        subtitle={t('session.autoStartRestHint')}
        isOn={settings.autoStartRest}
        onChange={(autoStartRest) => onChange({ autoStartRest })}
      />
      <SettingToggleRow
        title={t('session.restAlert')}
        subtitle={t('session.restAlertHint')}
        isOn={settings.restAlert}
        onChange={(restAlert) => onChange({ restAlert })}
      />
      <SettingToggleRow
        title={t('session.keepScreenAwake')}
        isOn={settings.keepScreenAwake}
        onChange={(keepScreenAwake) => onChange({ keepScreenAwake })}
      />
    </SettingsSection>
  )
}
