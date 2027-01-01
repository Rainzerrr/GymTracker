import type { ProgressTone } from '@shared/atoms/progress-ring'
import './progress-bar.scss'

type ProgressBarProps = {
  label: string
  // Avancement entre 0 et 1
  progress: number
  tone?: ProgressTone | 'ink'
}

export const ProgressBar = ({ label, progress, tone = 'accent' }: ProgressBarProps) => (
  <progress
    className={`progress-bar progress-bar--${tone}`}
    aria-label={label}
    value={progress}
    max={1}
  />
)
