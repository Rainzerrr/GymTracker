import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import './action-tile.scss'

type ActionTileProps = {
  icon: IconName
  label: string
  variant?: 'accent' | 'quiet' | 'danger'
  disabled?: boolean
  onClick: () => void
}

export const ActionTile = ({
  icon,
  label,
  variant = 'quiet',
  disabled,
  onClick,
}: ActionTileProps) => (
  <button
    type="button"
    className={`action-tile action-tile--${variant}`}
    disabled={disabled}
    onClick={onClick}
  >
    <Icon name={icon} />
    {label}
  </button>
)
