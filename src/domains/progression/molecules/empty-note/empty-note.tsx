import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import './empty-note.scss'

type EmptyNoteProps = {
  icon: IconName
  text: string
}

// Premier lancement : dit ce qui remplira l'écran.
export const EmptyNote = ({ icon, text }: EmptyNoteProps) => (
  <div className="empty-note">
    <span className="empty-note__icon">
      <Icon name={icon} />
    </span>
    <p className="empty-note__text">{text}</p>
  </div>
)
