import { buildExercisePerformanceIndex } from '@domains/progression/utils/build-exercise-performance-index'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import { useSessionLog } from './use-session-log'
import { deriveExerciseDetails } from '../utils/derive-active-exercises'
import { findLastSets, resolveNextTarget, resolveSetPrefill } from '../utils/set-prefill'

// Ce que l'utilisateur a fait la dernière fois sur un exercice, et ce qu'on lui propose cette fois.
export const useExerciseHistory = () => {
  const { sessionLog } = useSessionLog()
  const performanceIndex = buildExercisePerformanceIndex(sessionLog)

  return {
    performanceIndex,
    prefillFor: (exercise: SessionExercise) =>
      resolveSetPrefill(performanceIndex, deriveExerciseDetails(exercise)),
    lastSetsFor: (libraryExerciseId: string) => findLastSets(performanceIndex, libraryExerciseId),
    targetFor: (exercise: SessionExercise) =>
      resolveNextTarget(performanceIndex, deriveExerciseDetails(exercise)),
  }
}
