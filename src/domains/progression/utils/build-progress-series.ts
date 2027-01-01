import { STRENGTH_STANDARDS } from '../data/strength-standards'
import type { MeasureUnit } from '../types/measure'
import type { ProgressSeries } from '../types/progress-series'
import type { ExercisePerformance } from './build-exercise-performance-index'

const isTimed = (exerciseId: string): boolean => {
  const standard = STRENGTH_STANDARDS[exerciseId]

  return standard?.kind === 'reps' && standard.unit === 'seconds'
}

// Avec charge, on suit la 1RM estimée, au kilo près puisque c'est une estimation ; sans charge, les répétitions. Les deux ne se
// comparent pas : si l'exercice a changé de mode (tractions puis tractions lestées), la courbe ne
// garde que les séances faites comme la dernière.
export const buildProgressSeries = ({
  exerciseId,
  points,
}: ExercisePerformance): ProgressSeries => {
  const isLoaded = (points.at(-1)?.bestSet.weight ?? 0) > 0
  const unloadedUnit: MeasureUnit = isTimed(exerciseId) ? 'seconds' : 'reps'

  return {
    unit: isLoaded ? 'kg' : unloadedUnit,
    points: points
      .filter((point) => point.bestSet.weight > 0 === isLoaded)
      .map(({ completedAt, value }) => ({ completedAt, value: Math.round(value) })),
  }
}
