import { describe, expect, it } from 'vitest'
import type { SessionExercise } from '../types/session-exercise'
import { leaveSuperset, moveExercise, removeExercise, stepExercise } from './superset-order'

// « a b+c d » : b et c forment un superset.
const parse = (text: string): SessionExercise[] =>
  text.split(' ').flatMap((group) =>
    group.split('+').map((id, index, members) => ({
      id,
      libraryExerciseId: id,
      name: id,
      thumbnailUrl: '',
      targetLabel: '3 × 10',
      restLabel: 'repos 90s',
      linkedToNext: index < members.length - 1,
    })),
  )

const print = (exercises: SessionExercise[] | null) =>
  exercises
    ?.map(({ id, linkedToNext }) => id + (linkedToNext ? '+' : ' '))
    .join('')
    .trim()

describe('moveExercise', () => {
  it.each([
    ['a b c', 0, 2, 'b c a'],
    ['a b+c d', 1, 2, 'a c+b d'],
    ['a b+c d', 2, 3, 'a b d c'],
    ['a b+c d', 0, 1, 'b+a+c d'],
    ['a b+c d', 0, 2, 'b+c a d'],
    ['a b+c d', 3, 0, 'd a b+c'],
  ])('%s : %i vers %i → %s', (before, from, to, after) => {
    expect(print(moveExercise(parse(before), from, to))).toBe(after)
  })
})

describe('removeExercise', () => {
  it.each([
    ['a+b c', 1, 'a c'],
    ['a+b c', 0, 'b c'],
    ['a+b+c', 1, 'a+c'],
  ])('%s sans le %i → %s', (before, index, after) => {
    expect(print(removeExercise(parse(before), index))).toBe(after)
  })
})

describe('leaveSuperset', () => {
  it.each([
    ['a+b', 0, 'a b'],
    ['a+b', 1, 'a b'],
    ['a+b+c', 1, 'a+c b'],
  ])('%s, %i sort → %s', (before, index, after) => {
    expect(print(leaveSuperset(parse(before), index))).toBe(after)
  })
})

describe('stepExercise', () => {
  it.each([
    ['a b+c d', 0, 1, 'b+c a d'],
    ['a b+c d', 3, -1, 'a d b+c'],
    ['a b+c d', 2, 1, 'a b c d'],
    ['a b+c d', 2, -1, 'a c+b d'],
  ] as const)('%s : %i de %i → %s', (before, index, direction, after) => {
    expect(print(stepExercise(parse(before), index, direction))).toBe(after)
  })

  it('ne fait rien au bout de la séance', () => {
    expect(stepExercise(parse('a b'), 0, -1)).toBeNull()
  })
})
