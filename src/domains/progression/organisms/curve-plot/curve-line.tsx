import { useId } from 'react'
import type { CurveGeometry } from '../../utils/build-curve-geometry'

type CurveLineProps = {
  geometry: CurveGeometry
}

export const CurveLine = ({ geometry }: CurveLineProps) => {
  const gradientId = useId()

  return (
    <svg
      className="curve-plot__drawing"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
          <stop className="curve-plot__gradient-start" offset="0" />
          <stop className="curve-plot__gradient-end" offset="1" />
        </linearGradient>
      </defs>
      <path d={geometry.areaPath} fill={`url(#${gradientId})`} />
      <path className="curve-plot__line" d={geometry.linePath} />
    </svg>
  )
}
