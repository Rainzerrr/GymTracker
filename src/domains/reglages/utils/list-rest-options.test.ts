import { describe, expect, it } from 'vitest'
import { listRestOptions } from './list-rest-options'

const listLabels = (currentRest: string) => listRestOptions(currentRest).map(({ label }) => label)

describe('listRestOptions', () => {
  it('propose cinq durées courantes', () => {
    expect(listLabels('90s')).toEqual(['60 s', '75 s', '90 s', '2 min', '3 min'])
  })

  it("insère à sa place une durée enregistrée qui n'est plus proposée", () => {
    expect(listLabels('2min30')).toEqual(['60 s', '75 s', '90 s', '2 min', '2:30', '3 min'])
  })
})
