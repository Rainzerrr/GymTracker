import type { ProgressTone } from '@shared/atoms/progress-ring'
import { classNames } from '@shared/utils/class-names/class-names'
import './progress-bar.scss'

type ProgressBarProps = {
  label: string
  // Avancement entre 0 et 1
  progress: number
  tone?: ProgressTone | 'ink'
  // `surface` quand la barre est posée sur le fond de la page, hors d'une carte
  track?: 'default' | 'surface'
}

export const ProgressBar = ({
  label,
  progress,
  tone = 'accent',
  track = 'default',
}: ProgressBarProps) => (
  <progress
    className={classNames(
      'progress-bar',
      `progress-bar--${tone}`,
      track === 'surface' && 'progress-bar--on-background',
    )}
    aria-label={label}
    value={progress}
    max={1}
  />
)
