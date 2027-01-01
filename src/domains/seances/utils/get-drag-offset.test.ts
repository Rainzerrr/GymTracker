import { describe, expect, it } from 'vitest'
import { getDragOffset } from './get-drag-offset'

const offsets = (from: number, to: number) =>
  [0, 1, 2, 3].map((index) => getDragOffset({ from, to, offset: 7, gap: 50 }, index))

describe('getDragOffset', () => {
  it('leaves every row in place when nothing is dragged', () => {
    expect(getDragOffset(null, 1)).toBe(0)
  })

  it('moves the overtaken rows up when dragging down', () => {
    expect(offsets(0, 2)).toEqual([7, -50, -50, 0])
  })

  it('moves the overtaken rows down when dragging up', () => {
    expect(offsets(3, 1)).toEqual([0, 50, 50, 7])
  })
})
