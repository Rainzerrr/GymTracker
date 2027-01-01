import type { IconName } from '@shared/atoms/icon'

export type IconButtonProps = {
  icon: IconName
  label: string
  variant?: 'surface' | 'quiet' | 'accent' | 'dashed'
  size?: 'sm' | 'md'
  disabled?: boolean
  onClick: () => void
}
