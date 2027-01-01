import { useTranslation } from 'react-i18next'
import { ConfirmAction } from '@shared/molecules/confirm-action'
import { SettingsSection } from '../../molecules/settings-section'

type SettingsResetDataProps = {
  onReset: () => void
}

export const SettingsResetData = ({ onReset }: SettingsResetDataProps) => {
  const { t } = useTranslation('reglages')

  return (
    <SettingsSection title={t('resetData.label')} variant="plain">
      <ConfirmAction
        triggerLabel={t('resetData.trigger')}
        warning={t('resetData.warning')}
        cancelLabel={t('resetData.cancel')}
        confirmLabel={t('resetData.confirm')}
        onConfirm={onReset}
      />
    </SettingsSection>
  )
}
