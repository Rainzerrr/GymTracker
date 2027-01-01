import { describe, expect, it } from 'vitest'
import type { HomeDay } from '../types/home-day'
import { findNextTrainingDay } from './find-next-training-day'

const session = { id: 'push', name: 'Push A', focusLabel: 'Push', imageUrl: '', exercises: [] }

const buildWeek = (trainingIndexes: number[], doneIndexes: number[] = []): HomeDay[] =>
  Array.from({ length: 7 }, (_unused, index) => ({
    index,
    date: new Date(2026, 8, 7 + index),
    initial: '',
    isToday: false,
    status: doneIndexes.includes(index) ? 'done' : 'rest',
    session: trainingIndexes.includes(index) ? session : undefined,
  }))

describe('findNextTrainingDay', () => {
  it('trouve la prochaine séance de la semaine', () => {
    expect(findNextTrainingDay(buildWeek([0, 4]), 1, 1)?.index).toBe(4)
  })

  it('repart du lundi après la dernière séance de la semaine, même faite', () => {
    expect(findNextTrainingDay(buildWeek([0, 4], [0, 4]), 5, 5)?.index).toBe(0)
  })

  it('part d’aujourd’hui quand le jour choisi est passé', () => {
    expect(findNextTrainingDay(buildWeek([2, 3, 5]), 1, 3)?.index).toBe(3)
    expect(findNextTrainingDay(buildWeek([2, 3, 5], [3]), 1, 3)?.index).toBe(5)
  })

  it('ne trouve rien dans un planning vide', () => {
    expect(findNextTrainingDay(buildWeek([]), 2, 2)).toBeUndefined()
  })
})
