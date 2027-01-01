import { useResumableSession } from '@domains/seance-active/hooks/use-resumable-session'
import { hasProgress } from '@domains/seance-active/utils/live-session/live-exercise'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import type { HomeDay } from '../types/home-day'

/**
 * La séance entamée passe avant tout le reste : aujourd'hui la montre même si une autre est prévue,
 * si c'est un jour de repos ou si une première séance est déjà faite. Seulement ouverte, elle ne
 * compte que si c'est celle du jour.
 */
export const useResumableDay = (day: HomeDay) => {
  const { getSession } = useSessions()
  const resumable = useResumableSession()
  const session = resumable ? getSession(resumable.sessionId) : undefined
  const isPlannedOne = session !== undefined && session.id === day.session?.id && !day.entry
  const isStarted = resumable !== null && hasProgress(resumable)
  const isResumable = day.isToday && session !== undefined && (isStarted || isPlannedOne)
  const resumedDay: HomeDay = { ...day, session, entry: undefined, status: 'scheduled' }

  return { day: isResumable ? resumedDay : day, isResumable }
}
