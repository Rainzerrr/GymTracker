import {
  findExercise,
  getCurrentExercise,
  isExerciseComplete,
  updateExercise,
} from './live-exercise'
import { goToNextExercise } from './next-exercise'
import type { LiveSession, SetPosition } from '../../types/live-session'
import type { SetLogEntry } from '../../types/set-log-entry'

const moveOnIfComplete = (session: LiveSession, exerciseId: string): LiveSession => {
  const exercise = findExercise(session, exerciseId)
  const isDone = exercise !== undefined && isExerciseComplete(exercise)

  return isDone && session.currentExerciseId === exerciseId ? goToNextExercise(session) : session
}

// Valider une série sur un exercice déjà terminé en ajoute une : rien n'empêche d'en faire plus.
export const validateSet = (session: LiveSession, set: SetLogEntry, now: number): LiveSession => {
  const exercise = getCurrentExercise(session)
  const sets = [...exercise.sets, set]

  return goToNextExercise({
    ...updateExercise(session, exercise.id, {
      sets,
      setCount: Math.max(exercise.setCount, sets.length + exercise.skippedSets),
    }),
    lastActivityAt: now,
    lastValidatedSet: { exerciseId: exercise.id, setIndex: sets.length - 1 },
  })
}

export const correctSet = (
  session: LiveSession,
  { exerciseId, setIndex }: SetPosition,
  set: SetLogEntry,
): LiveSession => {
  const sets = findExercise(session, exerciseId)?.sets ?? []

  return updateExercise(session, exerciseId, {
    sets: sets.map((current, index) => (index === setIndex ? set : current)),
  })
}

// La série effacée redevient à faire : on y retourne tout de suite.
export const deleteSet = (
  session: LiveSession,
  { exerciseId, setIndex }: SetPosition,
): LiveSession => {
  const sets = findExercise(session, exerciseId)?.sets ?? []

  return {
    ...updateExercise(session, exerciseId, {
      sets: sets.filter((_unused, index) => index !== setIndex),
    }),
    currentExerciseId: exerciseId,
    lastValidatedSet: null,
  }
}

export const addSet = (session: LiveSession, exerciseId: string): LiveSession => {
  const exercise = findExercise(session, exerciseId)

  return exercise
    ? updateExercise(session, exerciseId, { setCount: exercise.setCount + 1 })
    : session
}

// On ne retire qu'une série encore à faire, et jamais la dernière de l'exercice.
export const canRemoveSet = (session: LiveSession, exerciseId: string): boolean => {
  const exercise = findExercise(session, exerciseId)

  return exercise !== undefined && !isExerciseComplete(exercise) && exercise.setCount > 1
}

export const removeSet = (session: LiveSession, exerciseId: string): LiveSession => {
  const exercise = findExercise(session, exerciseId)

  return exercise && canRemoveSet(session, exerciseId)
    ? moveOnIfComplete(
        updateExercise(session, exerciseId, { setCount: exercise.setCount - 1 }),
        exerciseId,
      )
    : session
}

export const skipSet = (session: LiveSession): LiveSession => {
  const exercise = getCurrentExercise(session)

  return isExerciseComplete(exercise)
    ? session
    : goToNextExercise(
        updateExercise(session, exercise.id, { skippedSets: exercise.skippedSets + 1 }),
      )
}

export const skipExercise = (session: LiveSession): LiveSession => {
  const exercise = getCurrentExercise(session)

  return goToNextExercise(
    updateExercise(session, exercise.id, {
      skippedSets: Math.max(exercise.skippedSets, exercise.setCount - exercise.sets.length),
    }),
  )
}

export const restoreSkippedSet = (session: LiveSession, exerciseId: string): LiveSession => {
  const exercise = findExercise(session, exerciseId)

  return exercise
    ? updateExercise(session, exerciseId, { skippedSets: Math.max(0, exercise.skippedSets - 1) })
    : session
}
