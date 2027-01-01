import type { ProgressSeries } from './progress-series'

type PerformedSet = { weight: number; reps: number }

export type ExerciseCurve = ProgressSeries & {
  exerciseId: string
  name: string
  // Toutes les séances de l'exercice, la plus récente en premier
  sessions: { completedAt: string; sets: PerformedSet[] }[]
}
