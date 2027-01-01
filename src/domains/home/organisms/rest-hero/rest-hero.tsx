import { useTranslation } from 'react-i18next'
import { Athlete } from '@shared/atoms/athlete'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { formatWeekday, formatWeekdayTitle } from '../../utils/format-weekday'
import type { HomeDay } from '../../types/home-day'
import './rest-hero.scss'

const REST_IMAGE_URL = '/images/athletes/repos-assis.webp'

type RestHeroProps = {
  day: HomeDay
  nextTrainingDay?: HomeDay
  isWeekEmpty: boolean
}

export const RestHero = ({ day, nextTrainingDay, isWeekEmpty }: RestHeroProps) => {
  const { t } = useTranslation('home')
  const nextSession = nextTrainingDay?.session

  return (
    <section className="rest-hero">
      <div className="rest-hero__athlete">
        <Athlete src={REST_IMAGE_URL} />
      </div>
      <div className="rest-hero__text">
        <ScreenTitle
          title={t(isWeekEmpty ? 'rest.emptyWeek' : 'rest.title')}
          subtitle={formatWeekdayTitle(day.date)}
          size="lg"
        />
        {nextTrainingDay && nextSession && (
          <p className="rest-hero__next">
            {t('rest.next')}
            <span className="rest-hero__next-session">
              {t('rest.nextSession', {
                name: nextSession.name,
                day: formatWeekday(nextTrainingDay.date),
              })}
            </span>
          </p>
        )}
      </div>
    </section>
  )
}
