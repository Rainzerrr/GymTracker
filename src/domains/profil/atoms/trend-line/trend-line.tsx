import { buildTrendPath, buildTrendPoints } from '../../utils/build-trend-points'
import './trend-line.scss'

type TrendLineProps = {
  values: number[]
  label: string
}

const VIEW_WIDTH = 358
const VIEW_HEIGHT = 62
// La courbe part du bord de la carte et s'arrête avant l'autre, sur la dernière valeur.
const FRAME = { width: 330, top: 10, bottom: 52 }
const MIN_SPAN_KG = 2

export const TrendLine = ({ values, label }: TrendLineProps) => {
  const points = buildTrendPoints(values, FRAME, MIN_SPAN_KG)
  const last = points[points.length - 1]

  return (
    <svg className="trend-line" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}>
      <title>{label}</title>
      <path className="trend-line__path" d={buildTrendPath(points)} />
      <circle className="trend-line__last" cx={last.x} cy={last.y} r="7" />
    </svg>
  )
}
