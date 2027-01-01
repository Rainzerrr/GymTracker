import { useTranslation } from 'react-i18next'
import { SettingsSection } from '@domains/reglages/molecules/settings-section'
import { ConfirmAction } from '@shared/molecules/confirm-action'

type SettingsSampleDataProps = {
  isActive: boolean
  onLoad: () => void
  onRestore: () => void
}

// Remplit l'app d'un historique fictif pour la découvrir, puis remet les vraies données.
export const SettingsSampleData = ({ isActive, onLoad, onRestore }: SettingsSampleDataProps) => {
  const { t } = useTranslation('sampleData')
  const action = isActive ? 'restore' : 'load'

  return (
    <SettingsSection title={t('label')} variant="plain">
      <ConfirmAction
        key={action}
        triggerLabel={t(`${action}.trigger`)}
        triggerVariant="surface"
        warning={t(`${action}.warning`)}
        cancelLabel={t('cancel')}
        confirmLabel={t(`${action}.confirm`)}
        confirmVariant="accent"
        onConfirm={isActive ? onRestore : onLoad}
      />
    </SettingsSection>
  )
}
