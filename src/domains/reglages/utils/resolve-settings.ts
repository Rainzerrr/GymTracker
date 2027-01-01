import { LANGUAGES } from '@shared/i18n/language'
import { DEFAULT_APP_SETTINGS } from '../data/default-settings'
import type { AppSettings } from '../types/app-settings'

// Un réglage absent (ajouté après coup) ou une langue inconnue retombe sur sa valeur par défaut.
export const resolveSettings = (stored: Partial<AppSettings>): AppSettings => {
  const settings = { ...DEFAULT_APP_SETTINGS, ...stored }

  return LANGUAGES.includes(settings.language)
    ? settings
    : { ...settings, language: DEFAULT_APP_SETTINGS.language }
}
