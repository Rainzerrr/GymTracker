import type { WeekPlan } from '@domains/seances/types/day-assignment'
import { SAMPLE_SESSIONS, TRAINING_DAY_OFFSETS } from '../data/sample-sessions'

const DAYS_PER_WEEK = 7

// Lundi = 0, comme dans le planning.
const getPlanDayIndex = (date: Date) => (date.getDay() + DAYS_PER_WEEK - 1) % DAYS_PER_WEEK

export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date)
  result.setDate(result.getDate() + days)

  return result
}

export const buildSamplePlan = (today: Date): WeekPlan => {
  const restDays = Array.from({ length: DAYS_PER_WEEK }, (_unused, index) => [index, 'rest'])
  const trainingDays = TRAINING_DAY_OFFSETS.map((offset, index) => [
    getPlanDayIndex(addDays(today, offset)),
    SAMPLE_SESSIONS[index].id,
  ])

  return Object.fromEntries([...restDays, ...trainingDays]) as WeekPlan
}
