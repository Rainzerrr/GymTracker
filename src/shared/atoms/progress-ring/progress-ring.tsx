import type { CSSProperties, ReactNode } from 'react'
import { classNames } from '@shared/utils/class-names/class-names'
import './progress-ring.scss'

export type ProgressTone = 'accent' | 'bronze' | 'argent' | 'or' | 'platine'

type ProgressRingProps = {
  // Avancement entre 0 et 1
  progress: number
  tone?: ProgressTone
  size?: 'sm' | 'md'
  children?: ReactNode
}

const RADIUS = 18
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export const ProgressRing = ({
  progress,
  tone = 'accent',
  size = 'md',
  children,
}: ProgressRingProps) => {
  const ratio = Math.min(1, Math.max(0, progress))
  const dash: CSSProperties = { strokeDasharray: `${ratio * CIRCUMFERENCE} ${CIRCUMFERENCE}` }
  const hasProgress = ratio > 0

  return (
    <span className={classNames('progress-ring', size === 'sm' && 'progress-ring--sm')}>
      <svg className="progress-ring__drawing" viewBox="0 0 44 44" aria-hidden="true">
        <circle className="progress-ring__track" cx="22" cy="22" r={RADIUS} />
        {hasProgress && (
          <circle
            className={`progress-ring__value progress-ring__value--${tone}`}
            cx="22"
            cy="22"
            r={RADIUS}
            style={dash}
          />
        )}
      </svg>
      <span className="progress-ring__label">{children}</span>
    </span>
  )
}
