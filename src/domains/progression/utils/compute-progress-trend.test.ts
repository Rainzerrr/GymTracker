import { describe, expect, it } from 'vitest'
import { computeProgressTrend } from './compute-progress-trend'

const point = (day: number, value: number) => ({
  completedAt: new Date(2026, 9, day, 18).toISOString(),
  value,
})

describe('computeProgressTrend', () => {
  it('compte en semaines sur une longue période', () => {
    expect(computeProgressTrend([point(1, 27), point(20, 29), point(71, 32.1)])).toEqual({
      delta: 5.1,
      span: 10,
      spanUnit: 'weeks',
    })
  })

  it('compte en jours au début, et signale une baisse', () => {
    expect(computeProgressTrend([point(1, 30), point(4, 28)])).toEqual({
      delta: -2,
      span: 3,
      spanUnit: 'days',
    })
  })

  it('ne dit rien avec une seule séance', () => {
    expect(computeProgressTrend([point(1, 30)])).toBeNull()
    expect(computeProgressTrend([])).toBeNull()
  })
})
