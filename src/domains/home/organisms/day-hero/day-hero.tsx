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
  isWeekEmpty: boolean
}

export const DayHero = ({ day, daySession, nextTrainingDay, isWeekEmpty }: DayHeroProps) => {
  const { t } = useTranslation('home')

  if (!daySession) {
    return <RestHero day={day} nextTrainingDay={nextTrainingDay} isWeekEmpty={isWeekEmpty} />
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
