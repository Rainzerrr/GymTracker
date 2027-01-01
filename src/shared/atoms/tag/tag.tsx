import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import './tag.scss'

type TagProps = {
  icon: IconName
  label: string
}

// Pastille d'information, non cliquable.
export const Tag = ({ icon, label }: TagProps) => (
  <span className="tag">
    <Icon name={icon} size="sm" />
    {label}
  </span>
)
