import { describe, expect, it } from 'vitest'
import { createLiveSession } from './create-live-session'
import { addExercise, postponeExercise, removeExercise, replaceExercise } from './exercise-actions'
import { moveGroup, toggleSuperset } from './order-actions'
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
      supersets: 0,
    })
  })

  it('ne compte pas ce qui revient au point de départ', () => {
    const replaced = replaceExercise(fresh, 'a', replacement, 'x')
    const original = { ...replacement, id: 'lib-a', name: 'a' }

    expect(hasChanges(describeFrom(moveGroup(moveGroup(fresh, 0, 1), 1, 0)))).toBe(false)
    expect(hasChanges(describeFrom(replaceExercise(replaced, 'x', original, 'y')))).toBe(false)
    expect(hasChanges(describeFrom(toggleSuperset(toggleSuperset(fresh, 'b'), 'b')))).toBe(false)
  })

  it('compte un exercice ajouté puis remplacé comme un simple ajout', () => {
    const added = addExercise(fresh, { ...program.exercises[0], id: 'd' })

    expect(describeFrom(replaceExercise(added, 'd', replacement, 'x'))).toMatchObject({
      addedExercises: 1,
      replacedExercises: 0,
    })
  })

  it('signale un superset formé ou défait, mais pas celui d’un exercice retiré', () => {
    expect(describeFrom(toggleSuperset(fresh, 'a')).supersets).toBe(1)
    expect(describeFrom(toggleSuperset(fresh, 'b')).supersets).toBe(1)
    expect(describeFrom(removeExercise(fresh, 'c'))).toMatchObject({
      removedExercises: 1,
      supersets: 0,
    })
  })
})

describe('applyChanges', () => {
  it('reporte le nouveau nombre de séries dans l’objectif', () => {
    expect(applyChanges(program.exercises, addSet(fresh, 'a'))[0].targetLabel).toBe('3 × 8-12')
  })

  it('remet à sa place un exercice fait plus tard, mais garde un ordre choisi', () => {
    expect(idsFrom(postponeExercise(fresh, 'a'))).toEqual(['a', 'b', 'c'])
    expect(idsFrom(moveGroup(fresh, 0, 1))).toEqual(['b', 'c', 'a'])
  })

  it('remplace l’exercice avec son nombre de séries complet', () => {
    const started = validateSet(fresh, aSet(60, 10), START)
    const [first] = applyChanges(program.exercises, replaceExercise(started, 'a', replacement, 'x'))

    expect(first).toMatchObject({ name: 'x', targetLabel: '2 × 8-12' })
  })
})
