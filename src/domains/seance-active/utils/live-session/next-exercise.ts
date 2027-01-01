import { resolveNextStep } from '../superset-progression'
import { countHandledSets, findGroup } from './live-exercise'
import type { LiveExercise, LiveSession } from '../../types/live-session'

// Exercice de la prochaine série : le suivant du superset, sinon le premier non terminé.
export const findNextExercise = (session: LiveSession): LiveExercise | null => {
  const { exercises, currentExerciseId } = session
  const indexOf = (exerciseId: string) => exercises.findIndex(({ id }) => id === exerciseId)
  const nextIndex = resolveNextStep(
    findGroup(exercises, currentExerciseId).map(({ id }) => indexOf(id)),
    indexOf(currentExerciseId),
    exercises.map(countHandledSets),
    exercises.map(({ setCount }) => setCount),
  )

  return exercises[nextIndex] ?? null
}

export const goToNextExercise = (session: LiveSession): LiveSession => ({
  ...session,
  currentExerciseId: findNextExercise(session)?.id ?? session.currentExerciseId,
})

// Dans un superset, on ne se repose qu'une fois le tour terminé.
export const isRestDue = (before: LiveSession, after: LiveSession): boolean => {
  const group = findGroup(after.exercises, before.currentExerciseId)
  const positionOf = (exerciseId: string) => group.findIndex(({ id }) => id === exerciseId)
  const nextPosition = positionOf(after.currentExerciseId)
  const isSameRound = nextPosition > positionOf(before.currentExerciseId)

  return findNextExercise(after) !== null && !isSameRound
}
