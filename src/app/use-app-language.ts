import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'

// Applique la langue des réglages. Renvoie la langue réellement chargée : elle sert de clé au
// routeur, pour que dates, nombres et noms d'exercices soient recalculés d'un coup.
export const useAppLanguage = (): string => {
  const { settings } = useAppSettings()
  const { i18n } = useTranslation()

  useEffect(() => {
    document.documentElement.lang = settings.language
    void i18n.changeLanguage(settings.language)
  }, [i18n, settings.language])

  return i18n.language
}
