import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { isLiveSessionStale } from '../utils/live-session/live-session-storage'
import { useLiveSessionStorage } from './use-live-session-storage'
import { useSessionCompletion } from './use-session-completion'

const LIVE_SESSION_PATH = '/seance-active/'

// Séance jamais terminée : ses séries sont enregistrées, à l'heure de la dernière, au lieu d'être perdues.
export const useStaleSessionRecovery = () => {
  const { liveSession } = useLiveSessionStorage()
  const { completeSession } = useSessionCompletion()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const recoverRef = useRef(() => {})

  useEffect(() => {
    recoverRef.current = () => {
      if (liveSession && isLiveSessionStale(liveSession, Date.now())) {
        completeSession(liveSession)

        // L'écran resté ouvert afficherait une séance vide, avec le chrono de la veille.
        if (pathname.startsWith(LIVE_SESSION_PATH)) {
          void navigate('/', { replace: true })
        }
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
