import type { ProgressPoint } from '../types/progress-series'

// Coordonnées en pourcentage du cadre : la courbe s'étire avec l'écran. Elle part du bord gauche,
// laisse à droite la place du dernier point, et garde de l'air en haut et en bas.
export const CURVE_RIGHT = 90
export const CURVE_TOP = 20
export const CURVE_BOTTOM = 73

const CURVE_MIDDLE = (CURVE_TOP + CURVE_BOTTOM) / 2
const FRAME_MIDDLE = 50

export type CurvePoint = { x: number; y: number }
export type CurveGeometry = {
  points: CurvePoint[]
  min: number
  max: number
  linePath: string
  areaPath: string
}

// Tangentes horizontales à chaque point : la courbe ne dépasse jamais les valeurs réelles.
const buildLinePath = (points: CurvePoint[]): string =>
  points
    .map(({ x, y }, index) => {
      const previous = points[index - 1]

      if (!previous) {
        return `M${x},${y}`
      }

      const middle = (previous.x + x) / 2

      return `C${middle},${previous.y} ${middle},${y} ${x},${y}`
    })
    .join('')

export const buildCurveGeometry = (series: ProgressPoint[]): CurveGeometry => {
  const values = series.map(({ value }) => value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const toY = (value: number) =>
    max === min
      ? CURVE_MIDDLE
      : CURVE_BOTTOM - ((value - min) / (max - min)) * (CURVE_BOTTOM - CURVE_TOP)

  const times = series.map(({ completedAt }) => new Date(completedAt).getTime())
  const start = times[0]
  const duration = times[times.length - 1] - start
  const toX = (time: number) =>
    duration > 0 ? ((time - start) / duration) * CURVE_RIGHT : FRAME_MIDDLE

  const points = series.map(({ value }, index) => ({ x: toX(times[index]), y: toY(value) }))
  const linePath = buildLinePath(points)
  const areaPath = `${linePath}L${points[points.length - 1].x},100L${points[0].x},100Z`

  return { points, min, max, linePath, areaPath }
}

export const findNearestPoint = (points: CurvePoint[], x: number): number =>
  points.reduce(
    (nearest, point, index) =>
      Math.abs(point.x - x) < Math.abs(points[nearest].x - x) ? index : nearest,
    0,
  )
