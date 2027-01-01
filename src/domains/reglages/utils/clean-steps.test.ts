import { describe, expect, it } from 'vitest'
import { cleanSteps } from './clean-steps'

describe('cleanSteps', () => {
  it('retire les lignes vides et les espaces en trop', () => {
    expect(cleanSteps([' Chat-vache ', '', '   ', 'Gainage'])).toEqual(['Chat-vache', 'Gainage'])
  })
})
