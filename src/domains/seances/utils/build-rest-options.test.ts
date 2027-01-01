import { describe, expect, it } from 'vitest'
import { buildRestOptions } from './build-rest-options'

const listLabels = (currentSeconds: number) =>
  buildRestOptions(currentSeconds).map(({ label }) => label)

describe('buildRestOptions', () => {
  it('propose de 30 secondes à 5 minutes', () => {
    expect(listLabels(90)).toEqual([
      '30 s',
      '45 s',
      '60 s',
      '75 s',
      '90 s',
      '2 min',
      '2:30',
      '3 min',
      '4 min',
      '5 min',
    ])
  })

  it("insère à sa place une durée enregistrée qui n'est plus proposée", () => {
    expect(listLabels(105).slice(4, 7)).toEqual(['90 s', '105 s', '2 min'])
  })
})
