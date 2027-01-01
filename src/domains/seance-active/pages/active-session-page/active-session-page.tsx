import { useParams, Navigate } from 'react-router-dom'
import { useLiveSession } from '../../hooks/use-live-session'
import { LiveSessionView } from '../../organisms/live-session-view'
import { SessionConflict } from '../../organisms/session-conflict'

export const ActiveSessionPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>()
  const live = useLiveSession(sessionId)
  const { session, otherSession, program } = live

  if (otherSession && program) {
    return <SessionConflict ongoing={otherSession} nextName={program.name} />
  }

  if (!session) {
    // Une séance sans exercice ne peut pas démarrer : on propose de la remplir.
    return <Navigate to={program ? `/seances/${program.id}` : '/'} replace />
  }

  return <LiveSessionView live={live} session={session} />
}
