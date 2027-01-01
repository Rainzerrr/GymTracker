import { useTranslation } from 'react-i18next'
import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'
import { Icon } from '@shared/atoms/icon'
import './onboarding-language.scss'

// Propose l'autre langue, écrite dans cette langue : lisible même sans comprendre l'écran.
export const OnboardingLanguage = () => {
  const { t } = useTranslation('onboarding')
  const { settings, updateSettings } = useAppSettings()
  const otherLanguage = settings.language === 'fr' ? 'en' : 'fr'

  return (
    <button
      type="button"
      className="onboarding-language"
      lang={otherLanguage}
      onClick={() => updateSettings({ language: otherLanguage })}
    >
      <Icon name="globe" size="sm" />
      {t('controls.otherLanguage')}
    </button>
  )
}
