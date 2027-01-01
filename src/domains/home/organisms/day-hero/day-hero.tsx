import { useTranslation } from 'react-i18next'
import type { HomeDay } from '../../types/home-day'
import { getSessionSubtitle } from '../../utils/get-session-subtitle'
import type { DaySession } from '../../utils/summarize-day-session'
import { RestHero } from '../rest-hero'
import { SessionHero } from '../session-hero'

type DayHeroProps = {
  day: HomeDay
  daySession?: DaySession
  nextTrainingDay?: HomeDay
}

export const DayHero = ({ day, daySession, nextTrainingDay }: DayHeroProps) => {
  const { t } = useTranslation('home')

  if (!daySession) {
    return <RestHero day={day} nextTrainingDay={nextTrainingDay} />
  }

  const { title, imageUrl, durationMinutes, setCount, action, exerciseCount } = daySession

  return (
    <SessionHero
      title={title}
      subtitle={getSessionSubtitle(t, day.date, action, exerciseCount)}
      imageUrl={imageUrl}
      durationMinutes={durationMinutes}
      setCount={setCount}
    />
  )
}
