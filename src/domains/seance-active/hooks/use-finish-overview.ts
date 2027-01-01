import type { LiveSession } from '../types/live-session'
import { isSessionFinished } from '../utils/live-session/live-exercise'
import { computeDurationMinutes, isCountedToLastSet } from '../utils/live-session/session-timing'
import { toLoggedExercises } from '../utils/live-session/to-logged-exercises'
import { findSessionRecords } from '../utils/session-records'
import { useExerciseHistory } from './use-exercise-history'

const sum = (values: number[]) => values.reduce((total, value) => total + value, 0)

// Bilan de la séance au moment de la terminer, avant de l'enregistrer.
export const useFinishOverview = (session: LiveSession, now: number) => {
  const { performanceIndex } = useExerciseHistory()

  return {
    isFinished: isSessionFinished(session),
    isCountedToLastSet: isCountedToLastSet(session, now),
    doneSets: sum(session.exercises.map(({ sets }) => sets.length)),
    totalSets: sum(session.exercises.map(({ setCount }) => setCount)),
    durationMinutes: computeDurationMinutes(session, now),
    recordCount: findSessionRecords(toLoggedExercises(session), performanceIndex).length,
  }
}
