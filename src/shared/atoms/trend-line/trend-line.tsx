import { buildTrendPath, buildTrendPoints } from '@shared/utils/chart/build-trend-points'
import './trend-line.scss'

type TrendLineProps = {
  values: number[]
  // Écart en dessous duquel la courbe n'occupe pas toute la hauteur
  minSpan: number
  size?: 'md' | 'sm'
  // Absent quand la valeur est déjà écrite à côté
  label?: string
}

// La courbe part du bord gauche et s'arrête avant l'autre, sur la dernière valeur.
const SHAPES = {
  md: { width: 358, height: 62, dot: 7, frame: { width: 330, top: 10, bottom: 52 } },
  sm: { width: 60, height: 24, dot: 3, frame: { width: 54, top: 5, bottom: 19 } },
}

export const TrendLine = ({ values, minSpan, size = 'md', label }: TrendLineProps) => {
  const { width, height, dot, frame } = SHAPES[size]
  const points = buildTrendPoints(values, frame, minSpan)
  const last = points[points.length - 1]

  return (
    <svg
      className={`trend-line trend-line--${size}`}
      viewBox={`0 0 ${width} ${height}`}
      aria-hidden={label ? undefined : true}
    >
      {label && <title>{label}</title>}
      <path className="trend-line__path" d={buildTrendPath(points)} />
      <circle className="trend-line__last" cx={last.x} cy={last.y} r={dot} />
    </svg>
  )
}
