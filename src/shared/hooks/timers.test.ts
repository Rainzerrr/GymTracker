import { describe, expect, it } from 'vitest'
import { computeElapsedSeconds } from './use-stopwatch'

describe('computeElapsedSeconds', () => {
  it('compte le temps réel écoulé, même si aucun tick n’a eu lieu entre-temps', () => {
    const startedAt = 1_000_000

    expect(computeElapsedSeconds(startedAt, startedAt + 95_400)).toBe(95)
  })

  it('ne devient jamais négatif', () => {
    expect(computeElapsedSeconds(5_000, 4_000)).toBe(0)
  })
})
