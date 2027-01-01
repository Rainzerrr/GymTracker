import type { WorkoutSession } from '@domains/seances/types/workout-session'
import type { LiveExercise, LiveSession, SetDraft } from '../../types/live-session'
import { toLiveExercise } from './live-exercise'

export const EMPTY_DRAFT: SetDraft = { weight: 0, reps: 0, rir: null }

// Un superset ne peut pas continuer après le dernier exercice.
export const closeLastGroup = (exercises: LiveExercise[]): LiveExercise[] =>
  exercises.map((exercise, index) =>
    index === exercises.length - 1 ? { ...exercise, linkedToNext: false } : exercise,
  )

export const createLiveSession = (program: WorkoutSession, startedAt: number): LiveSession => {
  const exercises = closeLastGroup(program.exercises.map(toLiveExercise))

  return {
    version: 2,
    sessionId: program.id,
    name: program.name,
    imageUrl: program.imageUrl,
    startedAt,
    lastActivityAt: startedAt,
    exercises,
    currentExerciseId: exercises[0]?.id ?? '',
    draft: EMPTY_DRAFT,
    rest: null,
    lastValidatedSet: null,
    hasReordered: false,
  }
}
