import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import type { WorkoutSession } from '@domains/seances/types/workout-session'
import type { WeekDayStatus } from './week-day-status'

export type HomeDay = {
  index: number
  date: Date
  initial: string
  isToday: boolean
  status: WeekDayStatus
  // Séance prévue au planning ce jour-là
  session?: WorkoutSession
  // Séance enregistrée ce jour-là, prévue ou non
  entry?: SessionLogEntry
}
