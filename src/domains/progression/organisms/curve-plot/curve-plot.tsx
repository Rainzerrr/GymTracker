import type { CSSProperties } from 'react'
import { useCurveSelection } from '../../hooks/use-curve-selection'
import { buildCurveGeometry } from '../../utils/build-curve-geometry'
import { formatMeasure } from '../../utils/format-measure'
import { formatSessionDate } from '../../utils/format-session-date'
import { CurveAxis } from './curve-axis'
import { CurveLine } from './curve-line'
import type { CurvePlotProps } from './curve-plot.types'
import './curve-plot.scss'

// Au repos, rien que la courbe. Dès qu'on la touche, ses repères apparaissent.
export const CurvePlot = ({ label, series, selectedIndex, onSelect }: CurvePlotProps) => {
  const { points, unit } = series
  const geometry = buildCurveGeometry(points)
  const markedIndex = selectedIndex ?? points.length - 1
  const marked = points[markedIndex]
  const markerStyle: CSSProperties = {
    left: `${geometry.points[markedIndex].x}%`,
    top: `${geometry.points[markedIndex].y}%`,
  }
  const handlers = useCurveSelection(geometry.points, selectedIndex, onSelect)
  const date = formatSessionDate(marked.completedAt, 'long')

  return (
    <div
      className="curve-plot"
      // Un <input type="range"> ne réagit pas au simple toucher sur iOS, et ignore l'écart entre les dates.
      // oxlint-disable-next-line jsx-a11y/prefer-tag-over-role
      role="slider"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={1}
      aria-valuemax={points.length}
      aria-valuenow={markedIndex + 1}
      aria-valuetext={`${date}, ${formatMeasure(marked.value, unit)}`}
      {...handlers}
    >
      <CurveLine geometry={geometry} />
      {selectedIndex !== null && <CurveAxis series={series} geometry={geometry} />}
      <span className="curve-plot__marker" style={markerStyle} />
    </div>
  )
}
