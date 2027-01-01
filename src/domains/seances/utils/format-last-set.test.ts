import { beforeAll, describe, expect, it } from 'vitest'
import i18n from '@shared/i18n/i18n'
import fr from '../translations/fr.json'
import { formatLastSet } from './format-last-set'

const now = new Date(2027, 0, 1, 12)

beforeAll(() => {
  i18n.addResourceBundle('fr', 'seances', fr)
})

describe('formatLastSet', () => {
  it('donne la charge, les reps et le jour', () => {
    const completedAt = new Date(2026, 11, 25, 18).toISOString()

    expect(formatLastSet({ completedAt, weight: 60, reps: 10 }, now)).toBe('60 × 10 le 25 déc.')
  })

  it('compte en reps sans charge, et dit « hier » pour la veille', () => {
    const completedAt = new Date(2026, 11, 31, 18).toISOString()

    expect(formatLastSet({ completedAt, weight: 0, reps: 12 }, now)).toBe('12 reps hier')
  })

  it('signale un exercice jamais fait', () => {
    expect(formatLastSet(undefined, now)).toBe('jamais fait')
  })
})
