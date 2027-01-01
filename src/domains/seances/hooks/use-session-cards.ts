import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { useToday } from '@shared/hooks/use-today'
import { findLastEntry } from '@domains/seance-active/utils/session-entries'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { getWeekDays } from '@shared/utils/date/get-week-days'
import type { WorkoutSession } from '../types/workout-session'
import { formatLastDone } from '../utils/format-session-moment'
import { formatSessionSummary } from '../utils/format-session-summary'
import { getSessionMinutes } from '../utils/session-duration'
import { useWeekPlan } from './use-week-plan'

// Les séances telles qu'on les présente : celle du jour d'abord, tant qu'elle reste à faire.
export const useSessionCards = (sessions: WorkoutSession[]) => {
  const { getAssignment } = useWeekPlan()
  const { sessionLog } = useSessionLog()
  const now = useToday()
  const todayIndex = getWeekDays(now).findIndex((day) => day.isToday)
  const todaySessionId = getAssignment(todayIndex)
  const isTodayDone = sessionLog.some(
    ({ completedAt }) => toLocalDateKey(new Date(completedAt)) === toLocalDateKey(now),
  )

  const cards = sessions.map((session) => {
    const { id, name, imageUrl, exercises } = session
    const lastEntry = findLastEntry(sessionLog, session)

    return {
      id,
      name,
      imageUrl,
      summary: formatSessionSummary(exercises.length, getSessionMinutes(exercises, lastEntry)),
      lastDone: formatLastDone(lastEntry?.completedAt, now),
      isToday: id === todaySessionId && !isTodayDone && exercises.length > 0,
    }
  })

  return [...cards].sort((a, b) => Number(b.isToday) - Number(a.isToday))
}
