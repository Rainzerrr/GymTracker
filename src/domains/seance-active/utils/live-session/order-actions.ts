import type { LiveSession } from '../../types/live-session'
import { groupExercises } from './live-exercise'

// Déplace un exercice, ou tout son superset d'un bloc. Les positions comptent les blocs.
export const moveGroup = (session: LiveSession, from: number, to: number): LiveSession => {
  const groups = groupExercises(session.exercises)

  if (to < 0 || to >= groups.length) {
    return session
  }

  const [moved] = groups.splice(from, 1)
  groups.splice(to, 0, moved)

  return { ...session, exercises: groups.flat(), hasReordered: true }
}

export const toggleSuperset = (session: LiveSession, exerciseId: string): LiveSession => ({
  ...session,
  exercises: session.exercises.map((exercise, index, all) =>
    exercise.id === exerciseId && index < all.length - 1
      ? { ...exercise, linkedToNext: !exercise.linkedToNext }
      : exercise,
  ),
})
