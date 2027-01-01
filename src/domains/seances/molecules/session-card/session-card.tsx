import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { classNames } from '@shared/utils/class-names/class-names'
import { AthleteCutout } from '../../atoms/athlete-cutout'
import './session-card.scss'

type SessionCardProps = {
  name: string
  imageUrl: string
  summary: string
  lastDone: string
  // Séance prévue aujourd'hui : mise en avant, avec de quoi la lancer
  isToday: boolean
  onOpen: () => void
  onStart: () => void
}

export const SessionCard = ({
  name,
  imageUrl,
  summary,
  lastDone,
  isToday,
  onOpen,
  onStart,
}: SessionCardProps) => {
  const { t } = useTranslation('seances')

  return (
    <article className={classNames('session-card', isToday && 'session-card--today')}>
      <button type="button" className="session-card__main" onClick={onOpen}>
        <span className="session-card__photo">
          <AthleteCutout src={imageUrl} />
        </span>
        <span className="session-card__name">{name}</span>
        <span className="session-card__details">{summary}</span>
        <span className="session-card__details">{isToday ? t('list.plannedToday') : lastDone}</span>
      </button>
      {isToday && (
        <div className="session-card__start">
          <Button
            label={t('list.start')}
            icon="play"
            variant="surface"
            size="sm"
            onClick={onStart}
          />
        </div>
      )}
    </article>
  )
}
