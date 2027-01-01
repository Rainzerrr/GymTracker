import { describe, expect, it } from 'vitest'
import { WEEKLY_TARGET_SETS } from '@domains/progression/data/muscle-config'
import { summarizeVolumeTargets } from './summarize-volume-targets'

describe('summarizeVolumeTargets', () => {
  it('donne un seul chiffre quand les gros muscles ont le même objectif', () => {
    expect(summarizeVolumeTargets(WEEKLY_TARGET_SETS)).toEqual({ kind: 'large', sets: 12 })
  })

  it("donne l'étendue quand ils diffèrent", () => {
    expect(summarizeVolumeTargets({ ...WEEKLY_TARGET_SETS, pectoraux: 16 })).toEqual({
      kind: 'range',
      min: 4,
      max: 16,
    })
  })
})
