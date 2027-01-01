import { describe, expect, it } from 'vitest'
import { createLiveSession } from './create-live-session'
import { addExercise, postponeExercise, replaceExercise } from './exercise-actions'
import { moveExercise } from './order-actions'
import { START, aSet, program, replacement } from './live-session.fixtures'
import { applyChanges, describeChanges, hasChanges } from './session-changes'
import { addSet, skipExercise, validateSet } from './set-actions'

const fresh = createLiveSession(program, START)
const describeFrom = (session = fresh) => describeChanges(program.exercises, session)
const idsFrom = (session = fresh) => applyChanges(program.exercises, session).map(({ id }) => id)

describe('describeChanges', () => {
  it('ne signale rien pour une séance suivie, des séries passées ou un exercice reporté', () => {
    expect(hasChanges(describeFrom(validateSet(fresh, aSet(60, 10), START)))).toBe(false)
    expect(hasChanges(describeFrom(skipExercise(fresh)))).toBe(false)
    expect(hasChanges(describeFrom(postponeExercise(fresh, 'a')))).toBe(false)
  })

  it('compte les séries et exercices ajoutés', () => {
    const session = addExercise(addSet(fresh, 'a'), { ...program.exercises[0], id: 'd' })

    expect(describeFrom(session)).toMatchObject({ addedSets: 1, addedExercises: 1 })
  })

  it('compte un exercice entamé puis remplacé comme un simple remplacement', () => {
    const started = validateSet(fresh, aSet(60, 10), START)

    expect(describeFrom(replaceExercise(started, 'a', replacement, 'x'))).toEqual({
      addedSets: 0,
      removedSets: 0,
      addedExercises: 0,
      removedExercises: 0,
      replacedExercises: 1,
      reordered: 0,
    })
  })
})

describe('applyChanges', () => {
  it('reporte le nouveau nombre de séries dans l’objectif', () => {
    expect(applyChanges(program.exercises, addSet(fresh, 'a'))[0].targetLabel).toBe('3 × 8-12')
  })

  it('remet à sa place un exercice fait plus tard, mais garde un ordre choisi', () => {
    expect(idsFrom(postponeExercise(fresh, 'a'))).toEqual(['a', 'b', 'c'])
    expect(idsFrom(moveExercise(fresh, 'a', 1))).toEqual(['b', 'c', 'a'])
  })

  it('remplace l’exercice avec son nombre de séries complet', () => {
    const started = validateSet(fresh, aSet(60, 10), START)
    const [first] = applyChanges(program.exercises, replaceExercise(started, 'a', replacement, 'x'))

    expect(first).toMatchObject({ name: 'x', targetLabel: '2 × 8-12' })
  })
})
