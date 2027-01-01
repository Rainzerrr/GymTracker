import type { LiveExercise, LiveSession } from '../../types/live-session'
import { groupExercises } from './live-exercise'

// Nouvel ordre issu d'un glisser-déposer, superset par superset.
export const reorderGroups = (session: LiveSession, groups: LiveExercise[][]): LiveSession => ({
  ...session,
  exercises: groups.flat(),
  hasReordered: true,
})

export const moveExercise = (
  session: LiveSession,
  exerciseId: string,
  direction: 1 | -1,
): LiveSession => {
  const groups = groupExercises(session.exercises)
  const from = groups.findIndex((group) => group.some(({ id }) => id === exerciseId))
  const to = from + direction

  if (from === -1 || to < 0 || to >= groups.length) {
    return session
  }

  const reordered = [...groups]
  reordered[from] = groups[to]
  reordered[to] = groups[from]

  return reorderGroups(session, reordered)
}

export const toggleSuperset = (session: LiveSession, exerciseId: string): LiveSession => ({
  ...session,
  exercises: session.exercises.map((exercise, index, all) =>
    exercise.id === exerciseId && index < all.length - 1
      ? { ...exercise, linkedToNext: !exercise.linkedToNext }
      : exercise,
  ),
})
