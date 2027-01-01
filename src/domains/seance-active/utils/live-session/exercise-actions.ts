import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import { findExercise, findGroup, groupExercises, isExerciseComplete, toLiveExercise } from './live-exercise'
import { goToNextExercise } from './next-exercise'
import type { LiveExercise, LiveSession } from '../../types/live-session'

export const addExercise = (session: LiveSession, exercise: SessionExercise): LiveSession => ({
  ...session,
  exercises: [...session.exercises, toLiveExercise({ ...exercise, linkedToNext: false })],
})

const swapIdentity = (exercise: LiveExercise, replacement: LibraryExercise): LiveExercise => ({
  ...exercise,
  libraryExerciseId: replacement.id,
  name: replacement.name,
  thumbnailUrl: replacement.thumbnailUrl,
})

/**
 * Remplace un exercice. Les séries déjà faites restent sur l'ancien : seules celles qui restent
 * passent sur le nouveau, placé juste après.
 */
export const replaceExercise = (
  session: LiveSession,
  exerciseId: string,
  replacement: LibraryExercise,
  newId: string,
): LiveSession => {
  const original = findExercise(session, exerciseId)

  if (!original) {
    return session
  }

  const hasStarted = original.sets.length > 0
  const remainingSets = Math.max(1, original.setCount - original.sets.length)
  const replaced = swapIdentity(
    {
      ...original,
      id: newId,
      replacesId: original.replacesId ?? original.id,
      setCount: hasStarted ? remainingSets : original.setCount,
      sets: [],
      skippedSets: 0,
      note: '',
    },
    replacement,
  )
  // Dans un superset, l'ancien exercice (terminé) reste un maillon de la chaîne.
  const isInSuperset = findGroup(session.exercises, exerciseId).length > 1
  const kept = {
    ...original,
    setCount: original.sets.length,
    skippedSets: 0,
    linkedToNext: isInSuperset,
  }
  const substitutes = hasStarted ? [kept, replaced] : [replaced]

  return {
    ...session,
    exercises: session.exercises.flatMap((exercise) =>
      exercise.id === exerciseId ? substitutes : [exercise],
    ),
    currentExerciseId: session.currentExerciseId === exerciseId ? newId : session.currentExerciseId,
  }
}

// Le dernier exercice d'un superset n'est lié à rien : l'avant-dernier hérite de cette fin.
export const removeExercise = (session: LiveSession, exerciseId: string): LiveSession => {
  const index = session.exercises.findIndex(({ id }) => id === exerciseId)

  if (index === -1 || session.exercises.length === 1) {
    return session
  }

  const removed = session.exercises[index]
  const exercises = session.exercises
    .map((exercise, position) =>
      position === index - 1
        ? { ...exercise, linkedToNext: exercise.linkedToNext && removed.linkedToNext }
        : exercise,
    )
    .filter(({ id }) => id !== exerciseId)
  const withoutExercise = {
    ...session,
    exercises,
    lastValidatedSet:
      session.lastValidatedSet?.exerciseId === exerciseId ? null : session.lastValidatedSet,
  }

  if (session.currentExerciseId !== exerciseId) {
    return withoutExercise
  }

  const neighbour = exercises[Math.min(index, exercises.length - 1)]
  const onNeighbour = { ...withoutExercise, currentExerciseId: neighbour.id }

  return isExerciseComplete(neighbour) ? goToNextExercise(onNeighbour) : onNeighbour
}

// Un superset se déplace d'un bloc : le séparer changerait l'entraînement.
export const postponeExercise = (session: LiveSession, exerciseId: string): LiveSession => {
  const group = findGroup(session.exercises, exerciseId)
  const others = session.exercises.filter((exercise) => !group.includes(exercise))
  const nextExercise = others.find((exercise) => !isExerciseComplete(exercise))

  return {
    ...session,
    exercises: [...others, ...group],
    currentExerciseId: nextExercise?.id ?? session.currentExerciseId,
  }
}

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
