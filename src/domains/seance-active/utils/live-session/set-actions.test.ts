import { describe, expect, it } from 'vitest'
import { createLiveSession } from './create-live-session'
import { findExercise, isSessionFinished } from './live-exercise'
import { START, aSet, program } from './live-session.fixtures'
import { isRestDue } from './next-exercise'
import {
  addSet,
  canRemoveSet,
  correctSet,
  deleteSet,
  removeSet,
  restoreSkippedSet,
  skipExercise,
  skipSet,
  validateSet,
} from './set-actions'

const fresh = createLiveSession(program, START)
const validate = (session = fresh, reps = 10) => validateSet(session, aSet(60, reps), START + 1000)

describe('validateSet', () => {
  it('enregistre la série et reste sur l’exercice', () => {
    const session = validate()

    expect(findExercise(session, 'a')?.sets).toEqual([aSet(60, 10)])
    expect(session.currentExerciseId).toBe('a')
    expect(session.lastValidatedSet).toEqual({ exerciseId: 'a', setIndex: 0 })
    expect(session.lastActivityAt).toBe(START + 1000)
  })

  it('passe à l’exercice suivant puis alterne dans le superset', () => {
    const visited: string[] = []
    let session = fresh

    for (let index = 0; index < 6; index += 1) {
      visited.push(session.currentExerciseId)
      session = validate(session)
    }

    expect(visited).toEqual(['a', 'a', 'b', 'c', 'b', 'c'])
    expect(isSessionFinished(session)).toBe(true)
  })

  it('ajoute une série quand l’exercice est déjà terminé', () => {
    const done = { ...validate(validate()), currentExerciseId: 'a' }

    expect(findExercise(validate(done), 'a')).toMatchObject({ setCount: 3 })
  })
})

describe('isRestDue', () => {
  const inSuperset = { ...fresh, currentExerciseId: 'b' }

  it('repose entre les séries, mais pas au milieu d’un tour de superset', () => {
    expect(isRestDue(fresh, validate())).toBe(true)

    const afterB = validate(inSuperset)
    expect(isRestDue(inSuperset, afterB)).toBe(false)
    expect(isRestDue(afterB, validate(afterB))).toBe(true)
  })

  it('ne repose pas après la toute dernière série', () => {
    const last = [1, 2, 3, 4, 5].reduce((session) => validate(session), fresh)

    expect(isRestDue(last, validate(last))).toBe(false)
  })
})

describe('corrections', () => {
  it('corrige une seule série', () => {
    const session = correctSet(
      validate(validate()),
      { exerciseId: 'a', setIndex: 0 },
      aSet(62.5, 8),
    )

    expect(findExercise(session, 'a')?.sets).toEqual([aSet(62.5, 8), aSet(60, 10)])
  })

  it('reporte la correction sur la série suivante, tant qu’on ne l’a pas ajustée', () => {
    const validated = { ...validate(), draft: aSet(60, 10) }
    const correct = (session: typeof validated) =>
      correctSet(session, { exerciseId: 'a', setIndex: 0 }, aSet(62.5, 8)).draft

    expect(correct(validated)).toEqual(aSet(62.5, 8))
    expect(correct({ ...validated, draft: aSet(65, 6) })).toEqual(aSet(65, 6))
  })

  it('remet à faire une série supprimée', () => {
    const session = deleteSet(validate(validate()), { exerciseId: 'a', setIndex: 1 })

    expect(findExercise(session, 'a')).toMatchObject({ setCount: 2, sets: [aSet(60, 10)] })
    expect(session.currentExerciseId).toBe('a')
  })
})

describe('nombre de séries', () => {
  it('ajoute puis retire une série prévue', () => {
    expect(findExercise(addSet(fresh, 'a'), 'a')?.setCount).toBe(3)
    expect(findExercise(removeSet(fresh, 'a'), 'a')?.setCount).toBe(1)
  })

  it('ne retire jamais une série faite ni la dernière', () => {
    expect(canRemoveSet(validate(validate()), 'a')).toBe(false)
    expect(canRemoveSet(removeSet(fresh, 'a'), 'a')).toBe(false)
  })

  it('avance si retirer la série termine l’exercice', () => {
    expect(removeSet(validate(), 'a').currentExerciseId).toBe('b')
  })

  it('passe une série, l’exercice entier, et permet d’y revenir', () => {
    expect(findExercise(skipSet(fresh), 'a')?.skippedSets).toBe(1)

    const skipped = skipExercise(fresh)
    expect(skipped.currentExerciseId).toBe('b')
    expect(findExercise(skipped, 'a')?.skippedSets).toBe(2)
    expect(findExercise(restoreSkippedSet(skipped, 'a'), 'a')?.skippedSets).toBe(1)
  })
})
