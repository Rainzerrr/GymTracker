import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { IconButton } from '@shared/atoms/icon-button'
import './home-header.scss'

type HomeHeaderProps = {
  streakCount: number
  // Ce que montre le bouton de droite : les exercices du jour, ou la semaine un jour de repos.
  // Absent quand il n'y a rien à montrer.
  list?: 'preview' | 'week'
  onOpenList: () => void
}

export const HomeHeader = ({ streakCount, list, onOpenList }: HomeHeaderProps) => {
  const { t } = useTranslation('home')

  return (
    <header className="home-header">
      <p className="home-header__streak">
        <Icon name="flame" size="sm" />
        {t('streak', { count: streakCount })}
      </p>
      {list && <IconButton icon="list" label={t(`openList.${list}`)} onClick={onOpenList} />}
    </header>
  )
}
