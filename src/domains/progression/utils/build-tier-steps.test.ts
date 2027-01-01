import { describe, expect, it } from 'vitest'
import { buildTierSteps } from './build-tier-steps'

describe('buildTierSteps', () => {
  it('situe chaque tier par rapport au tier actuel', () => {
    const steps = buildTierSteps({ tier: 'argent' })

    expect(steps.map(({ tier, status }) => [tier, status])).toEqual([
      ['bronze', 'achieved'],
      ['argent', 'current'],
      ['or', 'locked'],
      ['platine', 'locked'],
    ])
  })

  it('reprend la performance à atteindre quand elle existe', () => {
    const tierTargets = [40, 100, 130, 170].map((value) => ({ value, unit: 'kg' as const }))

    expect(buildTierSteps({ tier: 'bronze', tierTargets })[3].target?.value).toBe(170)
  })
})
