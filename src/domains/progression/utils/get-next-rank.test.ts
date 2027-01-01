import { describe, expect, it } from 'vitest'
import { getNextRank } from './get-next-rank'

describe('getNextRank', () => {
  it('monte d’un palier, puis change de tier', () => {
    expect(getNextRank('or', 1)).toEqual({ tier: 'or', subLevel: 2 })
    expect(getNextRank('or', 3)).toEqual({ tier: 'platine', subLevel: 1 })
  })

  it('s’arrête au sommet', () => {
    expect(getNextRank('platine', 3)).toBeNull()
  })
})
