import { useSessions } from '@domains/seances/hooks/use-sessions'
import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import type { LiveSession } from '../types/live-session'
import { isStoredLiveSession, readLiveSession } from '../utils/live-session/live-session-storage'
import type { StoredLiveSession } from '../utils/live-session/live-session-storage'

const STORAGE_KEY = 'seance-active/in-progress'

export const useLiveSessionStorage = () => {
  const { sessions } = useSessions()
  const [stored, setStored] = useLocalStorageState<StoredLiveSession>(STORAGE_KEY, null, {
    isValid: isStoredLiveSession,
  })

  return {
    liveSession: readLiveSession(stored, sessions),
    saveLiveSession: (update: (current: LiveSession | null) => LiveSession) =>
      setStored((current) => update(readLiveSession(current, sessions))),
    clearLiveSession: () => setStored(null),
  }
}
