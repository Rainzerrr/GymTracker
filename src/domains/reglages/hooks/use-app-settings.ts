import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import { isRecord } from '@shared/utils/storage/guards'
import { detectLanguage } from '@shared/i18n/language'
import type { AppSettings } from '../types/app-settings'
import { resolveSettings } from '../utils/resolve-settings'

const STORAGE_KEY = 'reglages/settings'

type StoredSettings = Partial<AppSettings>

// Au tout premier lancement, l'app prend la langue du téléphone.
const FIRST_LAUNCH_SETTINGS: StoredSettings = {
  language: detectLanguage(globalThis.navigator?.language),
}

export const useAppSettings = () => {
  const [stored, setStored] = useLocalStorageState<StoredSettings>(
    STORAGE_KEY,
    FIRST_LAUNCH_SETTINGS,
    {
      isValid: isRecord<StoredSettings>,
    },
  )

  const updateSettings = (patch: StoredSettings) => {
    setStored((current) => ({ ...current, ...patch }))
  }

  return { settings: resolveSettings(stored), updateSettings }
}
