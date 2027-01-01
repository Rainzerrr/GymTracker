import type { ProgressPoint } from '../types/progress-series'

const DAY_MS = 86_400_000
const DAYS_PER_WEEK = 7
const MIN_DAYS_FOR_WEEKS = 14

export type ProgressTrend = { delta: number; span: number; spanUnit: 'days' | 'weeks' }

// Écart entre la première et la dernière séance. `null` tant qu'il n'y a pas deux jours à comparer.
export const computeProgressTrend = (points: ProgressPoint[]): ProgressTrend | null => {
  const first = points[0]
  const last = points.at(-1)

  if (!first || !last) {
    return null
  }

  const elapsedMs = new Date(last.completedAt).getTime() - new Date(first.completedAt).getTime()
  const days = Math.round(elapsedMs / DAY_MS)

  if (days < 1) {
    return null
  }

  const delta = Math.round((last.value - first.value) * 10) / 10

  return days < MIN_DAYS_FOR_WEEKS
    ? { delta, span: days, spanUnit: 'days' }
    : { delta, span: Math.round(days / DAYS_PER_WEEK), spanUnit: 'weeks' }
}
