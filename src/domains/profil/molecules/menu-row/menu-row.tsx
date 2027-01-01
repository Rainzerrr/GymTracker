import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import './menu-row.scss'

type MenuRowProps = {
  icon: IconName
  label: string
  onClick: () => void
}

export const MenuRow = ({ icon, label, onClick }: MenuRowProps) => (
  <button type="button" className="menu-row" onClick={onClick}>
    <Icon name={icon} />
    <span className="menu-row__label">{label}</span>
    <span className="menu-row__arrow">
      <Icon name="right" size="sm" />
    </span>
  </button>
)
