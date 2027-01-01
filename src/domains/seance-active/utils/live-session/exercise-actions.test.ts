import { describe, expect, it } from 'vitest'
import { createLiveSession } from './create-live-session'
import {
  addExercise,
  canPostpone,
  postponeExercise,
  removeExercise,
  replaceExercise,
} from './exercise-actions'
import { moveGroup, toggleSuperset } from './order-actions'
import { groupExercises, updateExercise } from './live-exercise'
import { START, aSet, program, replacement } from './live-session.fixtures'
import { buildSetSlots } from './build-set-slots'
import { skipExercise, skipSet, validateSet } from './set-actions'
import type { LiveSession } from '../../types/live-session'

const fresh = createLiveSession(program, START)
const idsOf = (session: LiveSession) =>
  groupExercises(session.exercises).map((group) => group.map(({ id }) => id).join('+'))

describe('replaceExercise', () => {
  it('prend la place d’un exercice pas commencé', () => {
    const session = replaceExercise(fresh, 'a', replacement, 'x')

    expect(idsOf(session)).toEqual(['x', 'b+c'])
    expect(session.exercises[0]).toMatchObject({ name: 'x', setCount: 2, replacesId: 'a' })
    expect(session.currentExerciseId).toBe('x')
  })

  it('garde les séries déjà faites sur l’ancien exercice', () => {
    const started = validateSet(fresh, aSet(60, 10), START)
    const session = replaceExercise(started, 'a', replacement, 'x')

    expect(idsOf(session)).toEqual(['a', 'x', 'b+c'])
    expect(session.exercises[0]).toMatchObject({ setCount: 1, sets: [aSet(60, 10)] })
    expect(session.exercises[1]).toMatchObject({ setCount: 1, sets: [] })
  })

  it('garde la note, sur l’ancien exercice s’il est entamé', () => {
    const withNote = updateExercise(fresh, 'a', { note: 'coudes serrés' })
    const started = validateSet(withNote, aSet(60, 10), START)
    const notesOf = (session: LiveSession) => session.exercises.map(({ note }) => note)

    expect(notesOf(replaceExercise(withNote, 'a', replacement, 'x'))[0]).toBe('coudes serrés')
    expect(notesOf(replaceExercise(started, 'a', replacement, 'x'))).toEqual([
      'coudes serrés',
      '',
      '',
      '',
    ])
  })

  it('ne casse pas un superset entamé', () => {
    const started = validateSet({ ...fresh, currentExerciseId: 'c' }, aSet(20, 10), START)

    expect(idsOf(replaceExercise(started, 'c', replacement, 'x'))).toEqual(['a', 'b+c+x'])
  })
})

describe('removeExercise', () => {
  it('avance si on retire l’exercice en cours', () => {
    const session = removeExercise(fresh, 'a')

    expect(idsOf(session)).toEqual(['b+c'])
    expect(session.currentExerciseId).toBe('b')
  })

  it('délie le superset quand on retire son dernier exercice', () => {
    expect(removeExercise(fresh, 'c').exercises[1].linkedToNext).toBe(false)
  })

  it('garde toujours au moins un exercice', () => {
    const single = ['a', 'b', 'c'].reduce(removeExercise, fresh)

    expect(idsOf(single)).toEqual(['c'])
  })
})

describe('ordre', () => {
  it('ne reporte pas le dernier exercice qui reste à faire', () => {
    const onlyGroupLeft = skipExercise(fresh)

    expect(canPostpone(fresh, 'a')).toBe(true)
    expect(canPostpone(onlyGroupLeft, 'b')).toBe(false)
    expect(postponeExercise(onlyGroupLeft, 'b')).toBe(onlyGroupLeft)
  })

  it('remet un exercice à la fin sans compter comme un changement d’ordre', () => {
    const session = postponeExercise(fresh, 'a')

    expect(idsOf(session)).toEqual(['b+c', 'a'])
    expect(session.currentExerciseId).toBe('b')
    expect(session.hasReordered).toBe(false)
  })

  it('déplace un superset d’un bloc', () => {
    const session = moveGroup(fresh, 1, 0)

    expect(idsOf(session)).toEqual(['b+c', 'a'])
    expect(session.hasReordered).toBe(true)
  })

  it('ne dépasse pas les bords', () => {
    expect(moveGroup(fresh, 0, -1)).toBe(fresh)
  })
})

describe('ajout et superset', () => {
  it('va sur l’exercice ajouté quand le courant est terminé', () => {
    const added = { ...program.exercises[0], id: 'd' }
    const finished = skipExercise(skipExercise(skipExercise(fresh)))

    expect(addExercise(finished, added).currentExerciseId).toBe('d')
    expect(addExercise(fresh, added).currentExerciseId).toBe('a')
  })

  it('ajoute à la fin', () => {
    const session = addExercise(fresh, { ...program.exercises[0], id: 'd' })

    expect(idsOf(session)).toEqual(['a', 'b+c', 'd'])
  })

  it('lie et délie, sauf après le dernier exercice', () => {
    expect(idsOf(toggleSuperset(fresh, 'a'))).toEqual(['a+b+c'])
    expect(idsOf(toggleSuperset(fresh, 'b'))).toEqual(['a', 'b', 'c'])
    expect(idsOf(toggleSuperset(fresh, 'c'))).toEqual(['a', 'b+c'])
  })
})

describe('buildSetSlots', () => {
  it('barre la série passée au bout, sans décaler les numéros', () => {
    const [exercise] = skipSet(fresh).exercises

    expect(buildSetSlots(exercise, fresh.draft).map(({ status }) => status)).toEqual([
      'current',
      'skipped',
    ])
  })
})
