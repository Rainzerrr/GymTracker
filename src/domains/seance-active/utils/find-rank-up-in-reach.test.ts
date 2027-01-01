import { describe, expect, it } from 'vitest'
import { findRankUpInReach } from './find-rank-up-in-reach'

const pullUps = {
  exerciseId: 'tractions-supination',
  sets: [{ weight: 0, reps: 11 }],
  bodyWeightKg: 80,
}

describe('findRankUpInReach', () => {
  it('annonce le rang quand il manque quelques reps', () => {
    expect(findRankUpInReach({ ...pullUps, draft: { weight: 0, reps: 11 } })).toMatchObject({
      tier: 'or',
      subLevel: 1,
      reps: 13,
    })
  })

  it('se tait quand c’est trop loin, ou sans barème', () => {
    expect(findRankUpInReach({ ...pullUps, draft: { weight: 0, reps: 6 } })).toBeNull()
    expect(
      findRankUpInReach({ ...pullUps, exerciseId: 'inconnu', draft: { weight: 0, reps: 11 } }),
    ).toBeNull()
  })

  it('passe au palier d’après dès que la séance a débloqué celui-ci', () => {
    const sets = [...pullUps.sets, { weight: 0, reps: 13 }]

    expect(findRankUpInReach({ ...pullUps, sets, draft: { weight: 0, reps: 13 } })?.reps).not.toBe(
      13,
    )
  })
})
