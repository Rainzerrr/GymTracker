import type { SessionExercise } from '@domains/seances/types/session-exercise'
import type { SessionChanges } from '../utils/live-session/session-changes'

// Programme tel qu'il a été modifié pendant la séance, proposé à la fin.
export type ProgramProposal = {
  sessionId: string
  changes: SessionChanges
  exercises: SessionExercise[]
}

export type SessionSummary = {
  title: string
  imageUrl: string
  durationMinutes: number
  completedAt: string
  // Absent des résumés enregistrés avant la modification en cours de séance
  // Les passages de rang ne se fêtent qu'une fois
  hasSeenRankUps?: boolean
  proposal?: ProgramProposal | null
}
