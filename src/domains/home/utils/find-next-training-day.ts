import type { HomeDay } from '../types/home-day'

const DAYS_PER_WEEK = 7

// Prochaine séance prévue après le jour choisi, sans jamais remonter avant aujourd'hui. Le planning
// se répète : après dimanche, on repart du lundi suivant.
export const findNextTrainingDay = (
  days: HomeDay[],
  selectedIndex: number,
  todayIndex: number,
): HomeDay | undefined => {
  const startIndex = selectedIndex < todayIndex ? todayIndex : selectedIndex + 1
  const candidates = Array.from({ length: DAYS_PER_WEEK }, (_unused, offset) => startIndex + offset)
  const nextIndex = candidates.find((index) => {
    const day = days[index % DAYS_PER_WEEK]
    const isAlreadyDone = index < DAYS_PER_WEEK && day.status === 'done'

    return day.session !== undefined && !isAlreadyDone
  })

  return nextIndex === undefined ? undefined : days[nextIndex % DAYS_PER_WEEK]
}
