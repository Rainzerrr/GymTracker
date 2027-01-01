import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import { isRecord } from '@shared/utils/storage/guards'
import type { AppSettings } from '../types/app-settings'
import { resolveSettings } from '../utils/resolve-settings'

const STORAGE_KEY = 'reglages/settings'

type StoredSettings = Partial<AppSettings>

export const useAppSettings = () => {
  const [stored, setStored] = useLocalStorageState<StoredSettings>(
    STORAGE_KEY,
    {},
    {
      isValid: isRecord<StoredSettings>,
    },
  )

  const updateSettings = (patch: StoredSettings) => {
    setStored((current) => ({ ...current, ...patch }))
  }

  return { settings: resolveSettings(stored), updateSettings }
}
