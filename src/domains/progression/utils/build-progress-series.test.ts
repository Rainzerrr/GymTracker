import { describe, expect, it } from 'vitest'
import type { ExercisePerformance } from './build-exercise-performance-index'
import { buildProgressSeries } from './build-progress-series'
import { computeE1rm } from './compute-e1rm'

const performance = (
  exerciseId: string,
  bestSets: [weight: number, reps: number][],
): ExercisePerformance => ({
  exerciseId,
  name: exerciseId,
  thumbnailUrl: '',
  muscleGroup: 'dos',
  points: bestSets.map(([weight, reps], index) => ({
    completedAt: new Date(2026, 11, index + 1).toISOString(),
    value: computeE1rm(weight, reps),
    bestSet: { weight, reps },
    sets: [{ weight, reps, rir: null }],
  })),
})

const getValues = (input: ExercisePerformance) =>
  buildProgressSeries(input).points.map(({ value }) => value)

describe('buildProgressSeries', () => {
  it('suit la 1RM estimée en kilos quand il y a une charge', () => {
    const input = performance('rowing-barre', [
      [60, 8],
      [62.5, 8],
    ])

    expect(buildProgressSeries(input).unit).toBe('kg')
    expect(getValues(input)).toEqual([76, 79])
  })

  it('suit les répétitions sans charge, même à la barre de traction', () => {
    const input = performance('tractions-supination', [
      [0, 6],
      [0, 8],
    ])

    expect(buildProgressSeries(input).unit).toBe('reps')
    expect(getValues(input)).toEqual([6, 8])
  })

  it('ne mélange pas répétitions et kilos après un passage au lesté', () => {
    const input = performance('tractions-supination', [
      [0, 12],
      [10, 6],
      [15, 6],
    ])

    expect(buildProgressSeries(input).unit).toBe('kg')
    expect(getValues(input)).toEqual([12, 18])
  })
})
