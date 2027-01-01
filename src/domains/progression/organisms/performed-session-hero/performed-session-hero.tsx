import { useTranslation } from 'react-i18next'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import { classNames } from '@shared/utils/class-names/class-names'
import { resolveImageUrl } from '@shared/utils/image/image-url'
import { bindShortEnding } from '@shared/utils/text/bind-short-ending'
import { AthleteBust } from '../../atoms/athlete-bust'
import { InfoChip } from '../../atoms/info-chip'
import { computeSessionXp } from '../../utils/compute-session-xp'
import { countSets } from '../../utils/count-sets'
import { formatSessionDate } from '../../utils/format-session-date'
import './performed-session-hero.scss'

const LONG_NAME = 18

type PerformedSessionHeroProps = {
  entry: SessionLogEntry
}

export const PerformedSessionHero = ({ entry }: PerformedSessionHeroProps) => {
  const { t } = useTranslation('progression')
  const { sessionName, imageUrl, completedAt, durationMinutes, exercises } = entry

  return (
    <div className="performed-session-hero">
      <div className="performed-session-hero__photo">
        <AthleteBust src={resolveImageUrl(imageUrl)} />
      </div>
      <h1
        className={classNames(
          'performed-session-hero__title',
          sessionName.length > LONG_NAME && 'performed-session-hero__title--long',
        )}
      >
        {bindShortEnding(sessionName)}
      </h1>
      <p className="performed-session-hero__date">{formatSessionDate(completedAt, 'long')}</p>
      <ul className="performed-session-hero__facts" aria-label={t('sessionDetail.factsLabel')}>
        <li>
          <InfoChip label={t('sessionDetail.duration', { count: durationMinutes })} />
        </li>
        <li>
          <InfoChip label={t('sessionDetail.sets', { count: countSets(exercises) })} />
        </li>
        <li>
          <InfoChip label={t('xp', { amount: computeSessionXp(exercises) })} tone="accent" />
        </li>
      </ul>
    </div>
  )
}
