import type { WeekDayStatus } from '../types/week-day-status'

type WeekDayFacts = {
  isDone: boolean
  isTrainingDay: boolean
  isPast: boolean
  // Un jour prévu avant le début du programme n'est pas « manqué » : il n'existait pas encore.
  isBeforeProgram: boolean
}

export const getWeekDayStatus = ({
  isDone,
  isTrainingDay,
  isPast,
  isBeforeProgram,
}: WeekDayFacts): WeekDayStatus => {
  if (isDone) {
    return 'done'
  }

  if (!isTrainingDay) {
    return 'rest'
  }

  if (!isPast) {
    return 'scheduled'
  }

  return isBeforeProgram ? 'before-start' : 'missed'
}
