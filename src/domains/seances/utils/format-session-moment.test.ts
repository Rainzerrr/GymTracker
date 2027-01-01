import { beforeAll, describe, expect, it } from 'vitest'
import i18n from '@shared/i18n/i18n'
import fr from '../translations/fr.json'
import { formatLastDone } from './format-session-moment'

// Vendredi 1er janvier 2027
const now = new Date(2027, 0, 1, 12)

beforeAll(() => {
  i18n.addResourceBundle('fr', 'seances', fr)
})

describe('formatLastDone', () => {
  it.each([
    [new Date(2027, 0, 1, 8), 'Faite aujourd’hui'],
    [new Date(2026, 11, 31, 20), 'Faite hier'],
    [new Date(2026, 11, 28, 20), 'Faite lundi'],
    [new Date(2026, 11, 26, 20), 'Faite samedi'],
    [new Date(2026, 11, 25, 20), 'Faite il y a 7 jours'],
  ])('%s → %s', (date, expected) => {
    expect(formatLastDone(date.toISOString(), now)).toBe(expected)
  })

  it('le dit quand la séance n’a jamais été faite', () => {
    expect(formatLastDone(undefined, now)).toBe('Pas encore faite')
  })
})
