import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import './action-button.scss'

type ActionButtonProps = {
  label: string
  icon: IconName
  // Rappel à droite, par exemple la série sur le point d'être validée
  detail?: string
  disabled?: boolean
  onClick: () => void
}

// Action principale de l'écran : une seule par page.
export const ActionButton = ({ label, icon, detail, disabled, onClick }: ActionButtonProps) => (
  <button type="button" className="action-button" disabled={disabled} onClick={onClick}>
    <span className="action-button__icon">
      <Icon name={icon} />
    </span>
    <span className="action-button__label">{label}</span>
    {detail && <span className="action-button__detail">{detail}</span>}
  </button>
)
