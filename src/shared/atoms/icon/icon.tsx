import { ICON_PATHS } from './icon-paths'
import type { IconName } from './icon-paths'
import './icon.scss'

type IconProps = {
  name: IconName
  size?: 'sm' | 'md' | 'lg'
}

// Toujours décorative : le libellé est porté par l'élément qui la contient.
export const Icon = ({ name, size = 'md' }: IconProps) => (
  <svg className={`icon icon--${size}`} viewBox="0 0 24 24" aria-hidden="true">
    {ICON_PATHS[name]}
  </svg>
)
