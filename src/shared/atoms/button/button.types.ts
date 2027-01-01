import type { IconName } from '@shared/atoms/icon'

export type ButtonVariant = 'accent' | 'surface' | 'quiet' | 'ink' | 'danger' | 'dashed' | 'soft'

export type ButtonProps = {
  label: string
  variant?: ButtonVariant
  size?: 'sm' | 'md' | 'lg'
  icon?: IconName
  fullWidth?: boolean
  type?: 'button' | 'submit'
  disabled?: boolean
  onClick?: () => void
}
