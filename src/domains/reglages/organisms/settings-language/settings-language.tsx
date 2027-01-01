import { useTranslation } from 'react-i18next'
import { LANGUAGES } from '@shared/i18n/language'
import type { Language } from '@shared/i18n/language'
import { SegmentedControl } from '@shared/molecules/segmented-control'
import { SettingsSection } from '../../molecules/settings-section'

type SettingsLanguageProps = {
  language: Language
  onChange: (language: Language) => void
}

// Changer de langue reconstruit toute la page, qui repart du haut : on revient au choix de langue.
let shouldReveal = false

const revealAfterChange = (element: HTMLElement | null) => {
  if (element && shouldReveal) {
    shouldReveal = false
    element.scrollIntoView({ block: 'center' })
  }
}

export const SettingsLanguage = ({ language, onChange }: SettingsLanguageProps) => {
  const { t } = useTranslation('reglages')
  const segments = LANGUAGES.map((value) => ({ value, label: t(`language.names.${value}`) }))

  const handleChange = (next: Language) => {
    shouldReveal = next !== language
    onChange(next)
  }

  return (
    <div ref={revealAfterChange}>
      <SettingsSection title={t('language.label')} variant="plain">
        <SegmentedControl
          label={t('language.label')}
          segments={segments}
          value={language}
          onChange={handleChange}
        />
      </SettingsSection>
    </div>
  )
}
