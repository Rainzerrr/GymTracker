import type { LiveSession } from '../types/live-session'
import { buildDuel } from '../utils/duel/build-duel'
import { compareSets } from '../utils/duel/compare-sets'
import { findExercise } from '../utils/live-session/live-exercise'
import { useExerciseHistory } from './use-exercise-history'

// Le duel en cours contre la dernière fois, et le sort de la série qu'on vient de valider.
export const useLiveDuel = (session: LiveSession) => {
  const { lastSetsFor } = useExerciseHistory()
  const position = session.lastValidatedSet
  const exercise = position && findExercise(session, position.exerciseId)
  const set = position && exercise?.sets[position.setIndex]
  const previousSet = exercise && lastSetsFor(exercise.libraryExerciseId)?.[position.setIndex]

  return {
    duel: buildDuel(session.exercises, lastSetsFor),
    lastRound: set && previousSet ? { outcome: compareSets(set, previousSet), previousSet } : null,
  }
}
