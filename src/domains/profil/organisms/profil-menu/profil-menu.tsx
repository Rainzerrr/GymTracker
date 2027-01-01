import { useTranslation } from 'react-i18next'
import { MenuRow } from '../../molecules/menu-row'
import './profil-menu.scss'

type ProfilMenuProps = {
  onOpenPlanning: () => void
  onOpenBackup: () => void
  onOpenTour: () => void
}

export const ProfilMenu = ({ onOpenPlanning, onOpenBackup, onOpenTour }: ProfilMenuProps) => {
  const { t } = useTranslation('profil')

  return (
    <ul className="profil-menu">
      <li className="profil-menu__item">
        <MenuRow icon="calendar" label={t('menu.planning')} onClick={onOpenPlanning} />
      </li>
      <li className="profil-menu__item">
        <MenuRow icon="download" label={t('menu.backup')} onClick={onOpenBackup} />
      </li>
      <li className="profil-menu__item">
        <MenuRow icon="play-outline" label={t('menu.tour')} onClick={onOpenTour} />
      </li>
    </ul>
  )
}
