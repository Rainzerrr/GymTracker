import { describe, expect, it } from 'vitest'
import { formatSetSummary } from './format-set-summary'

describe('formatSetSummary', () => {
  it('ne répète pas une charge identique', () => {
    const sets = [10, 10, 9].map((reps) => ({ weight: 22.5, reps }))

    expect(formatSetSummary(sets)).toBe('22,5 × 10, 10, 9')
  })

  it('sépare les charges différentes', () => {
    const sets = [
      { weight: 24, reps: 10 },
      { weight: 20, reps: 12 },
      { weight: 20, reps: 11 },
    ]

    expect(formatSetSummary(sets)).toBe('24 × 10 / 20 × 12, 11')
  })

  it('ne garde que les répétitions au poids du corps', () => {
    expect(
      formatSetSummary([
        { weight: 0, reps: 12 },
        { weight: 0, reps: 10 },
      ]),
    ).toBe('12, 10')
  })
})
