import { describe, expect, it } from 'vitest'
import {
  CURVE_BOTTOM,
  CURVE_RIGHT,
  CURVE_TOP,
  buildCurveGeometry,
  findNearestPoint,
} from './build-curve-geometry'

const point = (day: number, value: number) => ({
  completedAt: new Date(2026, 9, day, 18).toISOString(),
  value,
})

describe('buildCurveGeometry', () => {
  it('place les points selon leur date et leur valeur', () => {
    const { points } = buildCurveGeometry([point(1, 20), point(2, 25), point(11, 30)])

    expect(points.map(({ x }) => Math.round(x))).toEqual([0, CURVE_RIGHT / 10, CURVE_RIGHT])
    expect(points.map(({ y }) => y)).toEqual([
      CURVE_BOTTOM,
      (CURVE_TOP + CURVE_BOTTOM) / 2,
      CURVE_TOP,
    ])
  })

  it('donne les valeurs extrêmes, qui servent de repères', () => {
    const { min, max } = buildCurveGeometry([point(1, 30), point(8, 27.5), point(15, 32)])

    expect([min, max]).toEqual([27.5, 32])
  })

  it('centre un point seul', () => {
    expect(buildCurveGeometry([point(1, 40)]).points).toEqual([
      { x: 50, y: (CURVE_TOP + CURVE_BOTTOM) / 2 },
    ])
  })

  it('trace une ligne droite quand rien ne bouge', () => {
    const { points } = buildCurveGeometry([point(1, 12), point(5, 12)])

    expect(new Set(points.map(({ y }) => y)).size).toBe(1)
  })
})

describe('findNearestPoint', () => {
  it('trouve la séance la plus proche du doigt', () => {
    const points = [0, 10, 90].map((x) => ({ x, y: 0 }))

    expect(findNearestPoint(points, 4)).toBe(0)
    expect(findNearestPoint(points, 30)).toBe(1)
    expect(findNearestPoint(points, 80)).toBe(2)
  })
})
