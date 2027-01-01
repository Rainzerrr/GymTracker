import { useSessions } from '@domains/seances/hooks/use-sessions'
import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import type { LiveSession } from '../types/live-session'
import type { ProgramProposal, SessionSummary } from '../types/session-summary'
import { applyChanges, describeChanges, hasChanges } from '../utils/live-session/session-changes'
import { computeDurationMinutes, resolveEndedAt } from '../utils/live-session/session-timing'
import { toLoggedExercises } from '../utils/live-session/to-logged-exercises'
import { useLiveSessionStorage } from './use-live-session-storage'
import { useSessionLog } from './use-session-log'

// Enregistre la séance : historique, résumé pour l'écran de fin, puis efface la séance en cours.
export const useSessionCompletion = () => {
  const { getSession } = useSessions()
  const { clearLiveSession } = useLiveSessionStorage()
  const { logSession } = useSessionLog()
  const [, setLastSummary] = useLocalStorageState<SessionSummary | null>(
    'seance-active/last-summary',
    null,
  )

  const buildProposal = (session: LiveSession): ProgramProposal | null => {
    const program = getSession(session.sessionId)?.exercises
    const changes = program && describeChanges(program, session)

    return program && changes && hasChanges(changes)
      ? { sessionId: session.sessionId, changes, exercises: applyChanges(program, session) }
      : null
  }

  // `now` : l'heure affichée quand on a demandé à terminer, pour garder la même durée partout.
  const completeSession = (session: LiveSession, now = Date.now()) => {
    const completedAt = new Date(resolveEndedAt(session, now)).toISOString()
    const exercises = toLoggedExercises(session)
    const overview = {
      imageUrl: session.imageUrl,
      durationMinutes: computeDurationMinutes(session, now),
      completedAt,
    }

    if (exercises.length > 0) {
      logSession({
        id: `log-${now}`,
        sessionId: session.sessionId,
        sessionName: session.name,
        exercises,
        ...overview,
      })
      setLastSummary({ title: session.name, proposal: buildProposal(session), ...overview })
    }

    clearLiveSession()
  }

  return { completeSession }
}
