import { describe, expect, it } from 'vitest'
import type { ExerciseLogEntry } from '@domains/seance-active/types/exercise-log-entry'
import { computeLiftedKilograms } from './compute-lifted-kilograms'

const exerciseWith = (...sets: [number, number][]): ExerciseLogEntry => ({
  libraryExerciseId: 'a',
  name: 'a',
  thumbnailUrl: '',
  muscleGroup: 'dos',
  sets: sets.map(([weight, reps]) => ({ weight, reps, rir: null })),
})

describe('computeLiftedKilograms', () => {
  it('additionne le poids de chaque répétition', () => {
    expect(computeLiftedKilograms([exerciseWith([60, 10], [62.5, 8]), exerciseWith([10, 5])])).toBe(
      1150,
    )
  })

  it('ne compte rien au poids du corps', () => {
    expect(computeLiftedKilograms([exerciseWith([0, 12])])).toBe(0)
  })
})
