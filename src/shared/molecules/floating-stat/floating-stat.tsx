import type { ReactNode } from 'react'
import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import type { ProgressTone } from '@shared/atoms/progress-ring'
import './floating-stat.scss'

type FloatingStatProps = {
  icon?: IconName
  // Remplace l'icône par un visuel, comme un disque de rang
  visual?: ReactNode
  value: string
  label: string
  tone?: ProgressTone | 'neutral'
}

export const FloatingStat = ({
  icon,
  visual,
  value,
  label,
  tone = 'neutral',
}: FloatingStatProps) => (
  <div className="floating-stat">
    {visual}
    {icon && (
      <span className={`floating-stat__icon floating-stat__icon--${tone}`}>
        <Icon name={icon} />
      </span>
    )}
    <span className="floating-stat__text">
      <span className="floating-stat__value">{value}</span>
      <span className="floating-stat__label">{label}</span>
    </span>
  </div>
)
