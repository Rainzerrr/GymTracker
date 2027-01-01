import { describe, expect, it } from 'vitest'
import { formatSessionDate } from './format-session-date'

const NOW = new Date(2027, 0, 1, 20)
const at = (year: number, month: number, day: number) =>
  new Date(year, month, day, 18).toISOString()

describe('formatSessionDate', () => {
  it('abrège la date dans une liste', () => {
    expect(formatSessionDate(at(2026, 11, 31), 'short', NOW, 'fr')).toBe('Jeu. 31 déc.')
  })

  it('écrit la date en entier dans un titre', () => {
    expect(formatSessionDate(at(2027, 0, 1), 'long', NOW, 'fr')).toBe('Vendredi 1 janvier')
  })

  it('précise l’année quand la séance date', () => {
    expect(formatSessionDate(at(2025, 11, 31), 'short', NOW, 'fr')).toBe('Mer. 31 déc. 2025')
  })

  it('suit la langue', () => {
    expect(formatSessionDate(at(2027, 0, 1), 'long', NOW, 'en')).toBe('Friday, January 1')
  })
})
