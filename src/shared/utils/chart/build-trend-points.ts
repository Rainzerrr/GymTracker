type Frame = { width: number; top: number; bottom: number }

export type TrendPoint = { x: number; y: number }

// Répartit les valeurs dans le cadre. En dessous de `minSpan` d'écart, la courbe n'occupe qu'une
// partie de la hauteur : 200 g de variation ne doivent pas ressembler à une chute.
export const buildTrendPoints = (
  values: number[],
  { width, top, bottom }: Frame,
  minSpan: number,
): TrendPoint[] => {
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = Math.max(max - min, minSpan)
  const middle = (min + max) / 2
  const lastIndex = Math.max(1, values.length - 1)

  return values.map((value, index) => ({
    x: (index / lastIndex) * width,
    y: (top + bottom) / 2 - ((value - middle) / span) * (bottom - top),
  }))
}

const round = (value: number) => Math.round(value * 10) / 10

const getSlope = (from: TrendPoint, to: TrendPoint) => (to.y - from.y) / (to.x - from.x)

// Pente en un point : nulle sur un creux ou un sommet, sinon moyenne des pentes voisines. La courbe
// reste ainsi entre les valeurs, sans rebond inventé.
const getTangent = (points: TrendPoint[], index: number): number => {
  const before = index > 0 ? getSlope(points[index - 1], points[index]) : undefined
  const after = index < points.length - 1 ? getSlope(points[index], points[index + 1]) : undefined

  if (before === undefined || after === undefined) {
    return before ?? after ?? 0
  }

  return before * after <= 0 ? 0 : (2 * before * after) / (before + after)
}

export const buildTrendPath = (points: TrendPoint[]): string =>
  points
    .map((point, index) => {
      const end = `${round(point.x)},${round(point.y)}`

      if (index === 0) {
        return `M${end}`
      }

      const previous = points[index - 1]
      const third = (point.x - previous.x) / 3
      const startY = previous.y + getTangent(points, index - 1) * third
      const endY = point.y - getTangent(points, index) * third

      return `C${round(previous.x + third)},${round(startY)} ${round(point.x - third)},${round(endY)} ${end}`
    })
    .join(' ')
