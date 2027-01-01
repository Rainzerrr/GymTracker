import type { ReactNode } from 'react'
import { classNames } from '@shared/utils/class-names/class-names'
import './tick-ring.scss'

const TICK_COUNT = 72
const TICKS = Array.from({ length: TICK_COUNT }, (_unused, index) => index)

type TickRingProps = {
  // Part restante, entre 0 et 1
  progress: number
  children: ReactNode
}

export const TickRing = ({ progress, children }: TickRingProps) => (
  <div className="tick-ring">
    <svg className="tick-ring__dial" viewBox="0 0 340 340" aria-hidden="true">
      <circle className="tick-ring__disc" cx="170" cy="170" r="136" />
      {TICKS.map((tick) => (
        <line
          key={tick}
          className={classNames(
            'tick-ring__tick',
            tick < progress * TICK_COUNT && 'tick-ring__tick--on',
          )}
          x1="170"
          y1="4"
          x2="170"
          y2="20"
          transform={`rotate(${(tick * 360) / TICK_COUNT} 170 170)`}
        />
      ))}
    </svg>
    <div className="tick-ring__content">{children}</div>
  </div>
)
