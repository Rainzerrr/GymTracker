import type { SessionExercise } from '@domains/seances/types/session-exercise'
import type { RirValue } from './rir-value'
import type { SetLogEntry } from './set-log-entry'

export type LiveExercise = SessionExercise & {
  setCount: number
  // Séries validées, dans l'ordre
  sets: SetLogEntry[]
  skippedSets: number
  note: string
  // Exercice du programme dont celui-ci prend la place (remplacement en cours de route)
  replacesId?: string
}

// Série en cours de saisie, pas encore validée
export type SetDraft = {
  weight: number
  reps: number
  rir: RirValue | null
}

export type LiveRest = {
  endsAt: number
  totalSeconds: number
  // Réduit en pastille, pour préparer la série suivante
  isMinimized?: boolean
}

export type SetPosition = { exerciseId: string; setIndex: number }

/**
 * Séance en cours, enregistrée à chaque action pour survivre à une fermeture de l'app. Elle a sa
 * propre liste d'exercices : on peut la modifier sans toucher au programme, et inversement.
 */
export type LiveSession = {
  version: 2
  sessionId: string
  name: string
  imageUrl: string
  startedAt: number
  // Dernière série validée : fait foi si on oublie de terminer la séance
  lastActivityAt: number
  exercises: LiveExercise[]
  currentExerciseId: string
  draft: SetDraft
  rest: LiveRest | null
  lastValidatedSet: SetPosition | null
  // Ordre changé volontairement (et pas un simple « plus tard »)
  hasReordered: boolean
}
