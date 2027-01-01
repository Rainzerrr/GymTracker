import { describe, expect, it } from 'vitest'
import { buildWheelSlots } from './build-wheel-slots'

const options = ['60s', '75s', '90s', '2min', '3min']

describe('buildWheelSlots', () => {
  it('place la sélection au centre, avec deux voisins de chaque côté', () => {
    expect(buildWheelSlots(options, 2)).toEqual(options)
  })

  it('laisse un vide au-delà des extrémités', () => {
    expect(buildWheelSlots(options, 0)).toEqual([null, null, '60s', '75s', '90s'])
    expect(buildWheelSlots(options, 4)).toEqual(['90s', '2min', '3min', null, null])
  })
})
