import { describe, expect, it } from 'vitest'
import { buildRestOptions } from './build-rest-options'

const listLabels = (currentSeconds: number) =>
  buildRestOptions(currentSeconds).map(({ label }) => label)

describe('buildRestOptions', () => {
  it('propose cinq durées courantes', () => {
    expect(listLabels(90)).toEqual(['60 s', '75 s', '90 s', '2 min', '3 min'])
  })

  it("insère à sa place une durée enregistrée qui n'est plus proposée", () => {
    expect(listLabels(150)).toEqual(['60 s', '75 s', '90 s', '2 min', '2:30', '3 min'])
  })
})
