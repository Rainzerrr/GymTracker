import { useNavigate } from 'react-router-dom'
import type { HomeDay } from '../types/home-day'
import type { HomeAction } from '../types/session-action'

// Ce que fait chaque action pour le jour choisi : lancer la séance, rouvrir celle d'un jour passé
// (pour la relire ou la rattraper), ou seulement en voir le contenu.
export const useHomeActions = (
  { session, entry, date }: HomeDay,
  openPreview: () => void,
): Record<HomeAction, () => void> => {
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

  const openPerformedSession = () => {
    if (entry) {
      navigate(`/progression/seances/${entry.id}`)
    }
  }

  return {
    start: startSession,
    resume: startSession,
    view: openPerformedSession,
    log: openLog,
    preview: openPreview,
    plan: () => navigate('/seances/planning'),
  }
}
