import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { buildExercisePerformanceIndex } from '@domains/progression/utils/build-exercise-performance-index'

// Meilleure série de la dernière fois, pour chaque exercice déjà fait.
export const useLastSets = () => {
  const { sessionLog } = useSessionLog()
  const performanceIndex = buildExercisePerformanceIndex(sessionLog)

  const getLastSet = (libraryExerciseId: string) => {
    const lastPoint = performanceIndex.get(libraryExerciseId)?.points.at(-1)

    return lastPoint && { completedAt: lastPoint.completedAt, ...lastPoint.bestSet }
  }

  return { getLastSet }
}
