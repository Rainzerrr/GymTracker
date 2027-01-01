import { describe, expect, it } from 'vitest'
import { getIsoWeek } from './get-iso-week'

describe('getIsoWeek', () => {
  it('rattache le 1er janvier à la semaine 53 quand l’année finit un jeudi', () => {
    expect(getIsoWeek(new Date(2027, 0, 1))).toBe(53)
  })

  it('commence la semaine 1 le lundi suivant', () => {
    expect(getIsoWeek(new Date(2027, 0, 3))).toBe(53)
    expect(getIsoWeek(new Date(2027, 0, 4))).toBe(1)
  })

  it('rattache fin décembre à la semaine 1 de l’année suivante', () => {
    expect(getIsoWeek(new Date(2024, 11, 30))).toBe(1)
  })
})
