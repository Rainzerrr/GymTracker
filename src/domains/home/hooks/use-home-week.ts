import { useState } from 'react'
import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import { useEnsurePlanStart, useWeekPlan } from '@domains/seances/hooks/use-week-plan'
import { getWeekDays } from '@shared/utils/date/get-week-days'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import type { HomeDay } from '../types/home-day'
import { findNextTrainingDay } from '../utils/find-next-training-day'
import { getWeekDayStatus } from '../utils/get-week-day-status'

type PickedDay = { index: number; todayKey: string }

// La semaine en cours : ce qui est prévu, ce qui est fait, et le jour choisi (aujourd'hui par défaut).
export const useHomeWeek = (today: Date) => {
  const { getSession } = useSessions()
  const { getAssignment, planStartKey } = useWeekPlan()
  const { sessionLog, getEntryForDate } = useSessionLog()
  const [pickedDay, setPickedDay] = useState<PickedDay | null>(null)
  const todayKey = toLocalDateKey(today)

  // Un planning déjà en place mais sans date de début (données antérieures) démarre à la première
  // séance enregistrée, ou aujourd'hui.
  const [earliestLogDate] = sessionLog.map((entry) => entry.completedAt).sort()
  useEnsurePlanStart(earliestLogDate ? toLocalDateKey(new Date(earliestLogDate)) : undefined)

  const days: HomeDay[] = getWeekDays(today).map((day) => {
    const session = getSession(getAssignment(day.index))
    const entry = getEntryForDate(day.date)
    const dayKey = toLocalDateKey(day.date)

    return {
      ...day,
      session,
      entry,
      status: getWeekDayStatus({
        isDone: entry !== undefined,
        isTrainingDay: session !== undefined,
        isPast: dayKey < todayKey,
        isBeforeProgram: planStartKey !== null && dayKey < planStartKey,
      }),
    }
  })

  const todayIndex = days.findIndex((day) => day.isToday)
  // Le lendemain, l'écran revient de lui-même sur aujourd'hui.
  const isPickValid = pickedDay?.todayKey === todayKey
  const selectedDay = days[isPickValid ? pickedDay.index : todayIndex]

  return {
    days,
    selectedDay,
    selectDay: (index: number) => setPickedDay({ index, todayKey }),
    isWeekEmpty: days.every(({ session }) => session === undefined),
    nextTrainingDay: findNextTrainingDay(days, selectedDay.index, todayIndex),
  }
}
