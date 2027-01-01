import type { WorkoutSession } from '@domains/seances/types/workout-session'
import type { ActiveSessionSnapshot } from '../../types/active-session-snapshot'
import type { LiveSession } from '../../types/live-session'
import { isStoredSnapshot } from '../active-session-snapshot'
import { createLiveSession } from './create-live-session'

// Au-delà, la séance est considérée terminée : on l'enregistre au lieu de laisser tourner le chrono.
export const LIVE_SESSION_MAX_AGE_MS = 12 * 60 * 60 * 1000

export type StoredLiveSession = LiveSession | ActiveSessionSnapshot | null

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isLiveExercise = (value: unknown): boolean =>
  isRecord(value) &&
  typeof value.id === 'string' &&
  typeof value.libraryExerciseId === 'string' &&
  typeof value.setCount === 'number' &&
  typeof value.skippedSets === 'number' &&
  Array.isArray(value.sets)

export const isLiveSession = (value: unknown): value is LiveSession =>
  isRecord(value) &&
  value.version === 2 &&
  typeof value.sessionId === 'string' &&
  typeof value.startedAt === 'number' &&
  typeof value.lastActivityAt === 'number' &&
  isRecord(value.draft) &&
  Array.isArray(value.exercises) &&
  value.exercises.length > 0 &&
  value.exercises.every(isLiveExercise)

export const isStoredLiveSession = (value: unknown): value is StoredLiveSession =>
  value === null || isLiveSession(value) || isStoredSnapshot(value)

// Séance commencée avec la version précédente de l'app : on retrouve ses exercices dans le programme.
const migrateSnapshot = (
  snapshot: ActiveSessionSnapshot,
  programs: WorkoutSession[],
): LiveSession | null => {
  const program = programs.find(({ id }) => id === snapshot.sessionId)

  if (!program || program.exercises.length !== snapshot.progress.length) {
    return null
  }

  const session = createLiveSession(program, snapshot.startedAt)
  const exercises = session.exercises.map((exercise, index) => {
    const sets = snapshot.setLogsByExercise[index] ?? []

    return {
      ...exercise,
      sets,
      skippedSets: Math.max(0, snapshot.progress[index] - sets.length),
      note: snapshot.notesByExercise[index] ?? '',
    }
  })

  return {
    ...session,
    exercises,
    currentExerciseId: exercises[snapshot.currentExerciseIndex]?.id ?? session.currentExerciseId,
    draft: { weight: snapshot.weight, reps: snapshot.reps, rir: snapshot.selectedRir },
  }
}

export const readLiveSession = (
  stored: StoredLiveSession,
  programs: WorkoutSession[],
): LiveSession | null => {
  if (stored === null || isLiveSession(stored)) {
    return stored
  }

  return migrateSnapshot(stored, programs)
}

export const isLiveSessionStale = (session: LiveSession, now: number): boolean =>
  now - Math.max(session.startedAt, session.lastActivityAt) >= LIVE_SESSION_MAX_AGE_MS
