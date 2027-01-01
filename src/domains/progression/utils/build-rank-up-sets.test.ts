import { describe, expect, it } from 'vitest'
import { STRENGTH_STANDARDS } from '../data/strength-standards'
import { buildRankUpSets } from './build-rank-up-sets'
import { computeMetric } from './rank-standard'

const bench = {
  standard: STRENGTH_STANDARDS['developpe-couche-barre'],
  bestSet: { weight: 80, reps: 8 },
  bodyWeightKg: 80,
  weightIncrement: 2.5,
}

describe('buildRankUpSets', () => {
  it('commence par la même charge avec quelques reps de plus', () => {
    const [first, ...heavier] = buildRankUpSets({ ...bench, targetMetric: 105 })

    expect(first).toEqual({ weight: 80, reps: 10 })
    expect(heavier.every(({ weight }) => weight > 80)).toBe(true)
  })

  it('ne propose que des séries qui suffisent vraiment', () => {
    const targetMetric = 112

    buildRankUpSets({ ...bench, targetMetric }).forEach((set) => {
      expect(computeMetric(bench.standard, set, 80)).toBeGreaterThanOrEqual(targetMetric)
    })
  })

  it('charge plus lourd quand il faudrait trop de reps', () => {
    const sets = buildRankUpSets({ ...bench, targetMetric: 130 })

    expect(sets.every(({ weight }) => weight > 80)).toBe(true)
  })

  it('compte en reps au poids du corps', () => {
    const sets = buildRankUpSets({
      standard: STRENGTH_STANDARDS['tractions-supination'],
      bestSet: { weight: 0, reps: 10 },
      targetMetric: 112,
      bodyWeightKg: 80,
      weightIncrement: 2.5,
    })

    expect(sets).toEqual([{ weight: 0, reps: 12 }])
  })
})
