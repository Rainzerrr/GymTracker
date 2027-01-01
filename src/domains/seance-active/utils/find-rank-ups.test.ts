import { describe, expect, it } from 'vitest'
import { buildExercisePerformanceIndex } from '@domains/progression/utils/build-exercise-performance-index'
import type { SessionLogEntry } from '../types/session-log-entry'
import { findRankUps } from './find-rank-ups'

const pullUps = (day: number, reps: number) => ({
  id: `s${day}`,
  completedAt: new Date(2026, 0, day).toISOString(),
  exercises: [
    {
      libraryExerciseId: 'tractions-supination',
      name: 'Tractions',
      thumbnailUrl: '',
      sets: [{ weight: 0, reps, rir: null }],
    },
  ],
})

const climb = (firstReps: number, secondReps: number) => {
  const log = [pullUps(1, firstReps), pullUps(2, secondReps)] as unknown as SessionLogEntry[]

  return findRankUps(
    log[1].exercises,
    buildExercisePerformanceIndex(log.slice(0, 1)),
    buildExercisePerformanceIndex(log),
    80,
  )
}

describe('findRankUps', () => {
  it('donne le rang quitté et le rang atteint', () => {
    expect(climb(11, 13)).toMatchObject([
      { from: { tier: 'argent', subLevel: 3 }, to: { tier: 'or', subLevel: 1 } },
    ])
  })

  it('reste vide sans nouveau palier', () => {
    expect(climb(11, 11)).toEqual([])
    expect(climb(11, 8)).toEqual([])
  })
})
