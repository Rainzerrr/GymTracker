import { useResumableSession } from '@domains/seance-active/hooks/use-resumable-session'
import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { useToday } from '@shared/hooks/use-today'
import { findLastEntry } from '@domains/seance-active/utils/session-entries'
import { hasProgress } from '@domains/seance-active/utils/live-session/live-exercise'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { getWeekDays } from '@shared/utils/date/get-week-days'
import type { SessionHighlight } from '../types/session-highlight'
import type { WorkoutSession } from '../types/workout-session'
import { formatLastDone } from '../utils/format-session-moment'
import { formatSessionSummary } from '../utils/format-session-summary'
import { getSessionMinutes } from '../utils/session-duration'
import { useWeekPlan } from './use-week-plan'

// Les séances telles qu'on les présente. Une seule est mise en avant, en tête de liste : celle
// qu'on a commencée, sinon celle du jour tant qu'elle reste à faire.
export const useSessionCards = (sessions: WorkoutSession[]) => {
  const { getAssignment } = useWeekPlan()
  const { sessionLog } = useSessionLog()
  const resumable = useResumableSession()
  const now = useToday()
  const todayIndex = getWeekDays(now).findIndex((day) => day.isToday)
  const todaySessionId = getAssignment(todayIndex)
  const isTodayDone = sessionLog.some(
    ({ completedAt }) => toLocalDateKey(new Date(completedAt)) === toLocalDateKey(now),
  )

  const ongoingId = resumable && hasProgress(resumable) ? resumable.sessionId : undefined
  const isOngoingListed = sessions.some(({ id }) => id === ongoingId)

  const getHighlight = ({ id, exercises }: WorkoutSession): SessionHighlight | undefined => {
    if (isOngoingListed) {
      return id === ongoingId ? 'ongoing' : undefined
    }

    return id === todaySessionId && !isTodayDone && exercises.length > 0 ? 'today' : undefined
  }

  const cards = sessions.map((session) => {
    const { id, name, imageUrl, exercises } = session
    const lastEntry = findLastEntry(sessionLog, session)

    return {
      id,
      name,
      imageUrl,
      summary: formatSessionSummary(exercises.length, getSessionMinutes(exercises, lastEntry)),
      lastDone: formatLastDone(lastEntry?.completedAt, now),
      highlight: getHighlight(session),
    }
  })

  return [...cards].sort((a, b) => Number(Boolean(b.highlight)) - Number(Boolean(a.highlight)))
}
