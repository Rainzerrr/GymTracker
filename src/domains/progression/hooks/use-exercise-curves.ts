import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import type { ExerciseCurve } from '../types/exercise-curve'
import { buildExercisePerformanceIndex } from '../utils/build-exercise-performance-index'
import { buildProgressSeries } from '../utils/build-progress-series'

const getLastTime = ({ points }: ExerciseCurve): number =>
  new Date(points.at(-1)?.completedAt ?? 0).getTime()

// Un exercice par courbe, le dernier travaillé en premier.
export const useExerciseCurves = (): ExerciseCurve[] => {
  const { sessionLog } = useSessionLog()
  const index = buildExercisePerformanceIndex(sessionLog)

  return Array.from(index.values())
    .map((performance) => ({
      ...buildProgressSeries(performance),
      exerciseId: performance.exerciseId,
      name: getExerciseName(performance.exerciseId, performance.name),
      sessions: performance.points
        .map(({ completedAt, sets }) => ({ completedAt, sets }))
        .reverse(),
    }))
    .sort((a, b) => getLastTime(b) - getLastTime(a) || a.name.localeCompare(b.name))
}
