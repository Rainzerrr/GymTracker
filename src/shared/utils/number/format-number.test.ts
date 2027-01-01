import { describe, expect, it } from 'vitest'
import { parseDecimal } from './format-number'

describe('parseDecimal', () => {
  it('accepte la virgule et le point', () => {
    expect(parseDecimal('62,5')).toBe(62.5)
    expect(parseDecimal('62.5')).toBe(62.5)
  })

  it('refuse une saisie vide, négative ou non numérique', () => {
    expect(parseDecimal(' ')).toBeNull()
    expect(parseDecimal('-5')).toBeNull()
    expect(parseDecimal('abc')).toBeNull()
  })
})
