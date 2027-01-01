import { Icon } from '@shared/atoms/icon'
import './profil-avatar.scss'

type ProfilAvatarProps = {
  initials: string
}

export const ProfilAvatar = ({ initials }: ProfilAvatarProps) => (
  <span className="profil-avatar" aria-hidden="true">
    {initials || <Icon name="user" size="lg" />}
  </span>
)
