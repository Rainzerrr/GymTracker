import { describe, expect, it } from 'vitest'
import type { ExerciseLogEntry } from '@domains/seance-active/types/exercise-log-entry'
import { countSets } from './count-sets'
import { getPerformedExercises } from './get-performed-exercises'

const exercise = (id: string, reps: number[]): ExerciseLogEntry => ({
  libraryExerciseId: id,
  name: id,
  thumbnailUrl: '',
  muscleGroup: 'bras',
  sets: reps.map((value) => ({ weight: 20, reps: value, rir: null })),
})

const SESSION = [exercise('dips', [0]), exercise('curl-barre', [10, 0, 9])]

describe('getPerformedExercises', () => {
  it('écarte les séries et les exercices passés, sans perdre leur place', () => {
    const [performed, ...others] = getPerformedExercises(SESSION)

    expect(others).toHaveLength(0)
    expect(performed.index).toBe(1)
    expect(performed.sets.map(({ reps }) => reps)).toEqual([10, 9])
  })
})

describe('countSets', () => {
  it('ne compte que les séries faites', () => {
    expect(countSets(SESSION)).toBe(2)
  })
})
