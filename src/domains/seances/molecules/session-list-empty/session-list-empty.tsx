import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { AthleteCutout } from '../../atoms/athlete-cutout'
import { DEFAULT_SESSION_IMAGE_URL } from '../../utils/default-session-image'
import './session-list-empty.scss'

type SessionListEmptyProps = {
  onInstallStarter: () => void
  onCreate: () => void
}

// Premier lancement : même carte que la séance du jour, avec les deux façons de commencer.
export const SessionListEmpty = ({ onInstallStarter, onCreate }: SessionListEmptyProps) => {
  const { t } = useTranslation('seances')

  return (
    <section className="session-list-empty">
      <div className="session-list-empty__photo">
        <AthleteCutout src={DEFAULT_SESSION_IMAGE_URL} />
      </div>
      <h2 className="session-list-empty__title">{t('list.emptyTitle')}</h2>
      <p className="session-list-empty__text">{t('list.emptyText')}</p>
      <div className="session-list-empty__actions">
        <Button label={t('list.installStarter')} variant="surface" onClick={onInstallStarter} />
        <Button label={t('list.createFirst')} variant="quiet" onClick={onCreate} />
      </div>
    </section>
  )
}
