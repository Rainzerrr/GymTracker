import { describe, expect, it } from 'vitest'
import { buildWeeklyActivity } from './build-weekly-activity'

const FRIDAY = new Date(2027, 0, 1, 12)
const at = (year: number, month: number, day: number) =>
  new Date(year, month, day, 18, 30).toISOString()

describe('buildWeeklyActivity', () => {
  it('donne huit semaines, la dernière étant celle en cours', () => {
    const weeks = buildWeeklyActivity([], FRIDAY)

    expect(weeks.map(({ weekNumber }) => weekNumber)).toEqual([46, 47, 48, 49, 50, 51, 52, 53])
    expect(weeks.filter(({ isCurrent }) => isCurrent)).toHaveLength(1)
    expect(weeks[7].isCurrent).toBe(true)
  })

  it('compte les séances du lundi au dimanche et ignore les plus anciennes', () => {
    const weeks = buildWeeklyActivity(
      [at(2026, 11, 27), at(2026, 11, 28), at(2026, 11, 31), at(2026, 5, 1)],
      FRIDAY,
    )

    expect(weeks.map(({ sessionCount }) => sessionCount)).toEqual([0, 0, 0, 0, 0, 0, 1, 2])
  })
})
