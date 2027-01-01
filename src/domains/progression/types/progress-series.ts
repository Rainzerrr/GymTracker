import type { MeasureUnit } from './measure'

export type ProgressPoint = { completedAt: string; value: number }

export type ProgressSeries = {
  unit: MeasureUnit
  // Une valeur par séance, dans l'ordre chronologique : la meilleure série du jour
  points: ProgressPoint[]
}
