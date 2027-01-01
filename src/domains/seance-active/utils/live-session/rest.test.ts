import { describe, expect, it } from 'vitest'
import { adjustRest, getRemainingSeconds } from './rest'

const NOW = 1_800_000_000_000
const rest = { endsAt: NOW + 30_000, totalSeconds: 90 }

describe('repos', () => {
  it('compte à partir de l’heure de fin', () => {
    expect(getRemainingSeconds(rest, NOW)).toBe(30)
    expect(getRemainingSeconds(rest, NOW + 60_000)).toBe(0)
  })

  it('arrondit à la seconde supérieure', () => {
    expect(getRemainingSeconds(rest, NOW + 28_200)).toBe(2)
  })

  it('ne dépasse pas la durée totale quand l’horloge est encore périmée', () => {
    expect(getRemainingSeconds(rest, 0)).toBe(90)
  })

  it('ajoute et retire du temps', () => {
    expect(adjustRest(rest, 15, NOW)).toEqual({ endsAt: NOW + 45_000, totalSeconds: 105 })
    expect(adjustRest(rest, -15, NOW)).toEqual({ endsAt: NOW + 15_000, totalSeconds: 75 })
  })

  it('termine le repos si on retire plus que ce qui reste', () => {
    expect(adjustRest({ ...rest, endsAt: NOW + 10_000 }, -15, NOW)).toBeNull()
  })
})
