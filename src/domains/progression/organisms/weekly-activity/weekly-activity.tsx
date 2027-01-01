import type { CSSProperties } from 'react'
import { useTranslation } from 'react-i18next'
import { classNames } from '@shared/utils/class-names/class-names'
import type { WeekActivity } from '../../utils/build-weekly-activity'
import './weekly-activity.scss'

type WeeklyActivityProps = {
  weeks: WeekActivity[]
}

// Hauteur d'une semaine pleine : sous trois séances, une seule ne doit pas remplir toute la barre.
const MIN_SCALE = 3

export const WeeklyActivity = ({ weeks }: WeeklyActivityProps) => {
  const { t } = useTranslation('progression')
  const scale = Math.max(MIN_SCALE, ...weeks.map(({ sessionCount }) => sessionCount))
  const getBarStyle = (count: number): CSSProperties => ({ height: `${(count / scale) * 100}%` })

  return (
    <ol className="weekly-activity" aria-label={t('sessions.weeksLabel')}>
      {weeks.map(({ key, weekNumber, sessionCount, isCurrent }) => (
        <li key={key} className="weekly-activity__week">
          <span className="weekly-activity__track">
            <span
              className={classNames(
                'weekly-activity__bar',
                isCurrent && 'weekly-activity__bar--current',
              )}
              style={getBarStyle(sessionCount)}
            />
          </span>
          <span aria-hidden="true">{t('sessions.weekShort', { week: weekNumber })}</span>
          <span className="weekly-activity__description">
            {t('sessions.weekDescription', { week: weekNumber, count: sessionCount })}
          </span>
        </li>
      ))}
    </ol>
  )
}
