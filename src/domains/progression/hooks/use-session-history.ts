import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { detectSessionFocus } from '@domains/seances/utils/detect-session-focus'
import type { HistoryItem } from '../types/history-item'
import { buildWeeklyActivity } from '../utils/build-weekly-activity'
import { computeSessionXp } from '../utils/compute-session-xp'

export const useSessionHistory = () => {
  const { sessionLog } = useSessionLog()

  const items: HistoryItem[] = [...sessionLog]
    .sort((a, b) => new Date(b.completedAt).getTime() - new Date(a.completedAt).getTime())
    .map((entry) => ({
      id: entry.id,
      name: entry.sessionName,
      imageUrl: entry.imageUrl,
      focus: detectSessionFocus(entry.exercises),
      completedAt: entry.completedAt,
      durationMinutes: entry.durationMinutes,
      xpGained: computeSessionXp(entry.exercises),
    }))

  return { items, weeks: buildWeeklyActivity(sessionLog.map(({ completedAt }) => completedAt)) }
}
