import { Icon } from '@shared/atoms/icon'
import { classNames } from '@shared/utils/class-names/class-names'
import type { IconButtonProps } from './icon-button.types'
import './icon-button.scss'

export const IconButton = ({
  icon,
  label,
  variant = 'surface',
  size = 'md',
  disabled = false,
  onClick,
}: IconButtonProps) => (
  <button
    type="button"
    className={classNames('icon-button', `icon-button--${variant}`, `icon-button--${size}`)}
    aria-label={label}
    disabled={disabled}
    onClick={onClick}
  >
    <Icon name={icon} />
  </button>
)
