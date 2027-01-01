import { describe, expect, it } from 'vitest'
import { splitPostureStep } from './split-posture-step'

describe('splitPostureStep', () => {
  it('sépare le nom et la quantité, à la française ou à l’anglaise', () => {
    expect(splitPostureStep('Chin tucks : 2 × 10')).toEqual({
      name: 'Chin tucks',
      detail: '2 × 10',
    })
    expect(splitPostureStep('Cat-cow: 10 slow')).toEqual({ name: 'Cat-cow', detail: '10 slow' })
  })

  it('garde entière une étape sans quantité', () => {
    expect(splitPostureStep('Gainage 1:30')).toEqual({ name: 'Gainage 1:30' })
  })
})
