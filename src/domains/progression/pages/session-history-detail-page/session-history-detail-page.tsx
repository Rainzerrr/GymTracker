import { Navigate, useParams } from 'react-router-dom'
import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { PerformedSession } from '../../blocks/performed-session'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'

export const SessionHistoryDetailPage = () => {
  const { entryId } = useParams<{ entryId: string }>()
  const { sessionLog } = useSessionLog()
  const entry = sessionLog.find(({ id }) => id === entryId)

  // Couvre aussi la suppression : la séance disparaît, on retombe sur l'historique.
  return entry ? (
    <PerformedSession entry={entry} />
  ) : (
    <Navigate to={PROGRESSION_VIEW_PATHS.sessions} replace />
  )
}
