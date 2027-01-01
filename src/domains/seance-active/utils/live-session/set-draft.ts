import type { SetPrefill } from '../set-prefill'
import type { LiveExercise, LiveSession, SetDraft } from '../../types/live-session'
import { getCurrentExercise } from './live-exercise'

// On repart de la série qu'on vient de faire ; sinon, de l'objectif tiré de la dernière séance.
export const buildDraft = (exercise: LiveExercise, prefill: SetPrefill): SetDraft => {
  const { weight, reps } = exercise.sets[exercise.sets.length - 1] ?? prefill

  return { weight, reps, rir: null }
}

// La saisie en cours ne change que si l'on passe à une autre série ou à un autre exercice.
export const needsNewDraft = (before: LiveSession, after: LiveSession): boolean => {
  const previous = getCurrentExercise(before)
  const current = getCurrentExercise(after)

  return (
    previous.id !== current.id ||
    previous.libraryExerciseId !== current.libraryExerciseId ||
    previous.sets.length !== current.sets.length
  )
}
