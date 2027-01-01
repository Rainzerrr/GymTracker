import { describe, expect, it } from 'vitest'
import { bindShortEnding } from './bind-short-ending'

describe('bindShortEnding', () => {
  it('colle une fin très courte au mot précédent', () => {
    expect(bindShortEnding('Full Body A')).toBe('Full Body\u00a0A')
  })

  it('laisse les autres titres tels quels', () => {
    expect(bindShortEnding('Ta séance')).toBe('Ta séance')
    expect(bindShortEnding('A')).toBe('A')
  })
})
