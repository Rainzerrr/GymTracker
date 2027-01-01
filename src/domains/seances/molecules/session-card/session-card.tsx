import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { classNames } from '@shared/utils/class-names/class-names'
import type { SessionHighlight } from '../../types/session-highlight'
import { AthleteCutout } from '../../atoms/athlete-cutout'
import './session-card.scss'

type SessionCardProps = {
  name: string
  imageUrl: string
  summary: string
  lastDone: string
  // Séance mise en avant, avec de quoi la lancer ou la reprendre
  highlight?: SessionHighlight
  onOpen: () => void
  onStart: () => void
}

export const SessionCard = ({
  name,
  imageUrl,
  summary,
  lastDone,
  highlight,
  onOpen,
  onStart,
}: SessionCardProps) => {
  const { t } = useTranslation('seances')

  return (
    <article className={classNames('session-card', highlight && 'session-card--highlighted')}>
      <button type="button" className="session-card__main" onClick={onOpen}>
        <span className="session-card__photo">
          <AthleteCutout src={imageUrl} />
        </span>
        <span className="session-card__name">{name}</span>
        <span className="session-card__details">{summary}</span>
        <span className="session-card__details">
          {highlight ? t(`list.highlight.${highlight}`) : lastDone}
        </span>
      </button>
      {highlight && (
        <div className="session-card__start">
          <Button
            label={t(`list.action.${highlight}`)}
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
