import { useVolumeDistribution } from '@domains/progression/hooks/use-volume-distribution'
import { useSessionStreak } from '@domains/seance-active/hooks/use-session-streak'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { summarizeDaySession } from '../utils/summarize-day-session'
import { useHomeWeek } from './use-home-week'
import { useIsSessionResumable } from './use-is-session-resumable'
import { usePostureChecklist } from './use-posture-checklist'
import { useSessionPreview } from './use-session-preview'

export const useHomeOverview = () => {
  const today = new Date()
  const { sessions } = useSessions()
  const { days, selectedDay, selectDay, nextTrainingDay } = useHomeWeek(today)
  const { musclesOnTarget, trackedMuscleCount } = useVolumeDistribution()
  const streakCount = useSessionStreak()
  const posture = usePostureChecklist(toLocalDateKey(today))

  const plannedSession = selectedDay.session
  const hasResumableSession = useIsSessionResumable(plannedSession, today)
  const preview = useSessionPreview(plannedSession?.id)

  return {
    hasNoSessions: sessions.length === 0,
    days,
    selectedDay,
    selectDay,
    nextTrainingDay,
    daySession: summarizeDaySession(selectedDay, hasResumableSession, preview),
    preview,
    streakCount,
    volume: { musclesOnTarget, trackedMuscleCount },
    posture,
  }
}
