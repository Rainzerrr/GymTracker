import { useVolumeDistribution } from '@domains/progression/hooks/use-volume-distribution'
import { useSessionStreak } from '@domains/seance-active/hooks/use-session-streak'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import { useToday } from '@shared/hooks/use-today'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { summarizeDaySession } from '../utils/summarize-day-session'
import { useHomeWeek } from './use-home-week'
import { usePostureChecklist } from './use-posture-checklist'
import { useResumableDay } from './use-resumable-day'
import { useSessionPreview } from './use-session-preview'

export const useHomeOverview = () => {
  const today = useToday()
  const { sessions } = useSessions()
  const { days, selectedDay: calendarDay, selectDay, nextTrainingDay } = useHomeWeek(today)
  const { musclesOnTarget, trackedMuscleCount } = useVolumeDistribution()
  const streakCount = useSessionStreak()
  const posture = usePostureChecklist(toLocalDateKey(today))

  const { day: selectedDay, isResumable } = useResumableDay(calendarDay)
  const preview = useSessionPreview(selectedDay.session?.id)

  return {
    hasNoSessions: sessions.length === 0,
    days,
    selectedDay,
    selectDay,
    nextTrainingDay,
    daySession: summarizeDaySession(selectedDay, isResumable, preview),
    preview,
    streakCount,
    volume: { musclesOnTarget, trackedMuscleCount },
    posture,
  }
}
