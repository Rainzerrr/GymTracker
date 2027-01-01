import { useState } from 'react'
import { getWeekdayNames } from '@shared/utils/date/get-weekday-names'
import { useToday } from '@shared/hooks/use-today'
import { getWeekDays } from '@shared/utils/date/get-week-days'
import type { DayAssignmentValue, WeekPlan } from '../types/day-assignment'
import { useSessions } from './use-sessions'
import { useWeekPlan } from './use-week-plan'

// Semaine en cours de modification : rien n'est enregistré tant que `save` n'est pas appelé.
export const useWeekPlanDraft = () => {
  const { sessions } = useSessions()
  const { getAssignment, setAssignments } = useWeekPlan()
  const [changes, setChanges] = useState<WeekPlan>({})
  const todayIndex = getWeekDays(useToday()).findIndex((day) => day.isToday)

  const days = getWeekdayNames().map((name, index) => {
    const value = changes[index] ?? getAssignment(index)
    const session = sessions.find(({ id }) => id === value)
    // Une séance supprimée depuis laisse un jour libre.
    const assignment: DayAssignmentValue = session || value === 'rest' ? value : 'free'

    return { index, name, assignment, session, isToday: index === todayIndex }
  })

  return {
    sessions,
    days,
    sessionCount: days.filter((day) => day.session).length,
    isDirty: Object.entries(changes).some(
      ([index, value]) => getAssignment(Number(index)) !== value,
    ),
    assign: (dayIndex: number, value: DayAssignmentValue) =>
      setChanges({ ...changes, [dayIndex]: value }),
    save: () => setAssignments(changes),
  }
}

export type WeekPlanDay = ReturnType<typeof useWeekPlanDraft>['days'][number]
