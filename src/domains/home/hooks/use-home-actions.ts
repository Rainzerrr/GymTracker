import { useNavigate } from 'react-router-dom'
import type { HomeDay } from '../types/home-day'
import type { SessionAction } from '../types/session-action'

// Ce que fait chaque action pour le jour choisi : lancer la séance, rouvrir celle d'un jour passé
// (à relire ou à rattraper), ou seulement en voir le contenu.
export const useHomeActions = (
  { session, date }: HomeDay,
  openPreview: () => void,
): Record<SessionAction, () => void> => {
  const navigate = useNavigate()

  const startSession = () => {
    if (session) {
      navigate(`/seance-active/${session.id}`)
    }
  }

  const openLog = () => {
    if (session) {
      navigate(`/seance-log/${session.id}?date=${encodeURIComponent(date.toISOString())}`)
    }
  }

  return {
    start: startSession,
    resume: startSession,
    view: openLog,
    log: openLog,
    preview: openPreview,
  }
}
