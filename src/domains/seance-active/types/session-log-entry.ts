import type { ExerciseLogEntry } from './exercise-log-entry'

export type SessionLogEntry = {
  id: string
  // Absent des entrées enregistrées avant que les séances puissent être renommées sans risque
  sessionId?: string
  sessionName: string
  imageUrl: string
  durationMinutes: number
  completedAt: string
  exercises: ExerciseLogEntry[]
}
