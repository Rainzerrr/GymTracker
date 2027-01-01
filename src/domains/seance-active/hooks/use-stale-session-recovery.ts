import { useEffect, useRef } from 'react'
import { isLiveSessionStale } from '../utils/live-session/live-session-storage'
import { useLiveSessionStorage } from './use-live-session-storage'
import { useSessionCompletion } from './use-session-completion'

// Séance jamais terminée : ses séries sont enregistrées, à l'heure de la dernière, au lieu d'être perdues.
export const useStaleSessionRecovery = () => {
  const { liveSession } = useLiveSessionStorage()
  const { completeSession } = useSessionCompletion()
  const recoverRef = useRef(() => {})

  useEffect(() => {
    recoverRef.current = () => {
      if (liveSession && isLiveSessionStale(liveSession, Date.now())) {
        completeSession(liveSession)
      }
    }
  })

  useEffect(() => {
    const recover = () => recoverRef.current()

    recover()
    document.addEventListener('visibilitychange', recover)

    return () => document.removeEventListener('visibilitychange', recover)
  }, [])
}
