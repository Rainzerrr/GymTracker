import { Icon } from '@shared/atoms/icon'
import { classNames } from '@shared/utils/class-names/class-names'
import type { ButtonProps } from './button.types'
import './button.scss'

export const Button = ({
  label,
  variant = 'accent',
  size = 'md',
  icon,
  fullWidth = false,
  type = 'button',
  disabled = false,
  onClick,
}: ButtonProps) => {
  const className = classNames(
    'button',
    `button--${variant}`,
    `button--${size}`,
    fullWidth && 'button--full-width',
  )

  return (
    <button type={type} className={className} disabled={disabled} onClick={onClick}>
      {icon && <Icon name={icon} size="sm" />}
      {label}
    </button>
  )
}
