import { useTranslation } from 'react-i18next'
import { IconButton } from '@shared/atoms/icon-button'
import { ProgressBar } from '@shared/atoms/progress-bar'
import { ProfilAvatar } from '../../atoms/profil-avatar'
import { EditableName } from '../../molecules/editable-name'
import { getInitials } from '../../utils/get-initials'
import type { ProfilHeaderProps } from './profil-header.types'
import './profil-header.scss'

export const ProfilHeader = ({
  displayName,
  levelLabel,
  levelProgress,
  onSaveName,
  onOpenSettings,
}: ProfilHeaderProps) => {
  const { t } = useTranslation('profil')

  return (
    <header className="profil-header">
      <div className="profil-header__identity">
        <ProfilAvatar initials={getInitials(displayName)} />
        <div className="profil-header__info">
          <EditableName name={displayName} onSave={onSaveName} />
          <p className="profil-header__level">{levelLabel}</p>
        </div>
        <IconButton icon="sliders" label={t('header.settings')} onClick={onOpenSettings} />
      </div>
      <div className="profil-header__progress">
        <ProgressBar
          label={t('header.levelProgress')}
          progress={levelProgress}
          tone="ink"
          track="surface"
        />
      </div>
    </header>
  )
}
