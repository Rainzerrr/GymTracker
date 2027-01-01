import { describe, expect, it } from 'vitest'
import { formatRestSeconds, formatTarget } from './format-exercise-target'

describe('formatTarget', () => {
  it.each([
    ['3 × 8-12', '3 × 8-12'],
    ['4 x 10', '4 × 10'],
    ['3 × Max', '3 × max'],
  ])('%s → %s', (stored, expected) => {
    expect(formatTarget(stored)).toBe(expected)
  })
})

describe('formatRestSeconds', () => {
  it('passe en minutes à partir de deux minutes', () => {
    expect(formatRestSeconds(90)).toBe('90 s')
    expect(formatRestSeconds(120)).toBe('2 min')
    expect(formatRestSeconds(150)).toBe('2 min 30')
  })
})
