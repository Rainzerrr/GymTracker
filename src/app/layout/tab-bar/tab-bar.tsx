import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router-dom'
import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import { classNames } from '@shared/utils/class-names/class-names'
import './tab-bar.scss'

type Tab = { to: string; labelKey: string; icon: IconName }

const TABS: Tab[] = [
  { to: '/', labelKey: 'navigation.home', icon: 'home' },
  { to: '/seances', labelKey: 'navigation.workouts', icon: 'barbell' },
  { to: '/progression', labelKey: 'navigation.progress', icon: 'chart' },
  { to: '/profil', labelKey: 'navigation.profile', icon: 'user' },
]

const getTabClassName = ({ isActive }: { isActive: boolean }) =>
  classNames('tab-bar__tab', isActive && 'tab-bar__tab--active')

export const TabBar = () => {
  const { t } = useTranslation('common')

  return (
    <div className="tab-bar">
      <nav className="tab-bar__pill">
        {TABS.map(({ to, labelKey, icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={getTabClassName}>
            <Icon name={icon} />
            <span className="tab-bar__label">{t(labelKey)}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
