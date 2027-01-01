import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { formatDurationClock } from '@shared/utils/date/format-duration-clock'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useSessionRest } from '../../hooks/use-session-rest'
import './rest-pill.scss'

// Repos réduit : le décompte reste en vue pendant qu'on prépare la série suivante.
export const RestPill = () => {
  const { t } = useTranslation('seanceActive')
  const { session, apply } = useLiveSessionContext()
  const { remainingSeconds, expandRest } = useSessionRest(session.rest, apply)
  const clock = formatDurationClock(remainingSeconds)

  return (
    <button
      type="button"
      className="rest-pill"
      aria-label={t('rest.expand', { clock })}
      onClick={expandRest}
    >
      <Icon name="timer" size="sm" />
      {clock}
    </button>
  )
}
