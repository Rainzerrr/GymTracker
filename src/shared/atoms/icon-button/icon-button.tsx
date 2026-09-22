import type { IconButtonProps } from './icon-button.types'
import './icon-button.scss'

export const IconButton = ({ icon, label, onClick }: IconButtonProps) => {
  return (
    <button type="button" className="icon-button" aria-label={label} onClick={onClick}>
      {icon}
    </button>
  )
}
