import { formatShortDateLabel } from '@shared/utils/date/format-date-label'
import type { ProgressSeries } from '../../types/progress-series'
import { CURVE_BOTTOM, CURVE_TOP } from '../../utils/build-curve-geometry'
import type { CurveGeometry } from '../../utils/build-curve-geometry'
import { formatMeasure } from '../../utils/format-measure'

type CurveAxisProps = {
  series: ProgressSeries
  geometry: CurveGeometry
}

// Valeurs extrêmes, première et dernière dates.
export const CurveAxis = ({ series, geometry }: CurveAxisProps) => {
  const { points, unit } = series
  const { min, max } = geometry
  const levels = [
    { value: max, y: CURVE_TOP },
    { value: min, y: CURVE_BOTTOM },
  ]

  return (
    <div className="curve-plot__axis" aria-hidden="true">
      {max > min &&
        levels.map(({ value, y }) => (
          <span key={value} className="curve-plot__level" style={{ top: `${y}%` }}>
            {formatMeasure(value, unit)}
          </span>
        ))}
      <span className="curve-plot__date curve-plot__date--first">
        {formatShortDateLabel(points[0].completedAt)}
      </span>
      <span className="curve-plot__date curve-plot__date--last">
        {formatShortDateLabel(points[points.length - 1].completedAt)}
      </span>
    </div>
  )
}
