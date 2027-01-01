import './text-action.scss'

type TextActionProps = {
  label: string
  variant?: 'default' | 'danger'
  onClick: () => void
}

// Action discrète, sans fond.
export const TextAction = ({ label, variant = 'default', onClick }: TextActionProps) => (
  <button type="button" className={`text-action text-action--${variant}`} onClick={onClick}>
    {label}
  </button>
)
