import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { useSessionStreak } from '@domains/seance-active/hooks/use-session-streak'

export const useProfilOverview = () => {
  const { sessionLog } = useSessionLog()
  const streakCount = useSessionStreak()

  const loggedSets = sessionLog
    .flatMap((entry) => entry.exercises)
    .flatMap((exercise) => exercise.sets)
    .filter((set) => set.reps > 0)

  return {
    sessionCount: sessionLog.length,
    minutesTrained: sessionLog.reduce((total, entry) => total + entry.durationMinutes, 0),
    setCount: loggedSets.length,
    streakCount,
  }
}
