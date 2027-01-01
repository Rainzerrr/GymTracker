import { describe, expect, it } from 'vitest'
import { getDropIndex } from './get-drop-index'

const centers = [40, 130, 220, 310]

describe('getDropIndex', () => {
  it.each([
    [1, 130, 1],
    [1, 219, 1],
    [1, 221, 2],
    [1, 900, 3],
    [2, 39, 0],
  ])('depuis %i, centre à %i → %i', (from, center, expected) => {
    expect(getDropIndex(centers, from, center)).toBe(expected)
  })
})
