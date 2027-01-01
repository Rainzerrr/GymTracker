import type { SessionFocus } from '@domains/seances/types/session-focus'

export type HistoryItem = {
  id: string
  name: string
  imageUrl: string
  focus: SessionFocus | null
  completedAt: string
  durationMinutes: number
  xpGained: number
}
