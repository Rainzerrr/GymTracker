import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { buildDuelHistory } from '@domains/seance-active/utils/duel/build-duel-history'
import { detectSessionFocus } from '@domains/seances/utils/detect-session-focus'
import { useToday } from '@shared/hooks/use-today'
import type { HistoryItem } from '../types/history-item'
import { buildWeeklyActivity } from '../utils/build-weekly-activity'
import { computeSessionXp } from '../utils/compute-session-xp'

export const useSessionHistory = () => {
  const today = useToday()
  const { sessionLog } = useSessionLog()
  const completedAtDates = sessionLog.map(({ completedAt }) => completedAt)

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

  return {
    items,
    duels: buildDuelHistory(sessionLog),
    weeks: buildWeeklyActivity(completedAtDates, today),
  }
}
