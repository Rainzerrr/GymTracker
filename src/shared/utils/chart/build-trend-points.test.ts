import { describe, expect, it } from 'vitest'
import { buildTrendPath, buildTrendPoints } from './build-trend-points'

const frame = { width: 100, top: 10, bottom: 50 }

describe('buildTrendPoints', () => {
  it('étale les valeurs sur toute la largeur et la hauteur', () => {
    expect(buildTrendPoints([82, 80], frame, 2)).toEqual([
      { x: 0, y: 10 },
      { x: 100, y: 50 },
    ])
  })

  it('garde une petite variation petite', () => {
    const [first, last] = buildTrendPoints([80.2, 80], frame, 2)

    expect(last.y - first.y).toBeCloseTo(4)
  })

  it('place des valeurs identiques au milieu', () => {
    expect(buildTrendPoints([80, 80], frame, 2).map(({ y }) => y)).toEqual([30, 30])
  })
})

describe('buildTrendPath', () => {
  it('trace une droite entre deux points', () => {
    expect(
      buildTrendPath([
        { x: 0, y: 10 },
        { x: 90, y: 40 },
      ]),
    ).toBe('M0,10 C30,20 60,30 90,40')
  })

  it('arrive à plat sur un creux, sans le dépasser', () => {
    expect(
      buildTrendPath([
        { x: 0, y: 10 },
        { x: 30, y: 40 },
        { x: 60, y: 10 },
      ]),
    ).toBe('M0,10 C10,20 20,40 30,40 C40,40 50,20 60,10')
  })
})
