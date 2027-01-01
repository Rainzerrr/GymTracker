import { describe, expect, it } from 'vitest'
import { getMsUntilMidnight } from './get-ms-until-midnight'

describe('getMsUntilMidnight', () => {
  it('donne le temps restant avant le lendemain', () => {
    expect(getMsUntilMidnight(new Date(2026, 8, 7, 23, 59, 30))).toBe(30_000)
  })

  it('compte une journée entière à minuit pile', () => {
    expect(getMsUntilMidnight(new Date(2026, 8, 7))).toBe(86_400_000)
  })

  it('passe au mois suivant', () => {
    expect(getMsUntilMidnight(new Date(2026, 11, 31, 23, 0))).toBe(3_600_000)
  })
})
