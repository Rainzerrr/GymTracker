import { getStartOfWeek } from '@shared/utils/date/get-start-of-week'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { getIsoWeek } from './get-iso-week'

const WEEKS_SHOWN = 8
const DAYS_PER_WEEK = 7

export type WeekActivity = {
  key: string
  weekNumber: number
  sessionCount: number
  isCurrent: boolean
}

// Nombre de séances de chacune des dernières semaines, de la plus ancienne à la semaine en cours.
export const buildWeeklyActivity = (
  completedAtDates: string[],
  referenceDate: Date = new Date(),
): WeekActivity[] => {
  const countByWeek = new Map<string, number>()

  completedAtDates.forEach((iso) => {
    const key = toLocalDateKey(getStartOfWeek(new Date(iso)))
    countByWeek.set(key, (countByWeek.get(key) ?? 0) + 1)
  })

  const currentWeek = getStartOfWeek(referenceDate)

  return Array.from({ length: WEEKS_SHOWN }, (_unused, index) => {
    const weeksAgo = WEEKS_SHOWN - 1 - index
    const monday = new Date(currentWeek)
    monday.setDate(monday.getDate() - weeksAgo * DAYS_PER_WEEK)
    const key = toLocalDateKey(monday)

    return {
      key,
      weekNumber: getIsoWeek(monday),
      sessionCount: countByWeek.get(key) ?? 0,
      isCurrent: weeksAgo === 0,
    }
  })
}
