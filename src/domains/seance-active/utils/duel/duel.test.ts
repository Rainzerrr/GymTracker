import { describe, expect, it } from 'vitest'
import type { SessionLogEntry } from '../../types/session-log-entry'
import { buildDuel } from './build-duel'
import { buildDuelHistory, countWinStreak } from './build-duel-history'
import { compareSets } from './compare-sets'

const set = (weight: number, reps: number) => ({ weight, reps, rir: null })

const session = (day: number, sets: ReturnType<typeof set>[], exerciseId = 'a') =>
  ({
    id: `s${day}`,
    completedAt: new Date(2026, 0, day).toISOString(),
    exercises: [{ libraryExerciseId: exerciseId, name: 'A', sets }],
  }) as unknown as SessionLogEntry

describe('compareSets', () => {
  it('gagne avec plus lourd ou plus de reps', () => {
    expect(compareSets(set(62.5, 10), set(60, 10))).toBe('won')
    expect(compareSets(set(60, 11), set(60, 10))).toBe('won')
    expect(compareSets(set(60, 10), set(60, 10))).toBe('tied')
    expect(compareSets(set(60, 9), set(60, 10))).toBe('lost')
  })

  it('compte les reps au poids du corps, et préfère le lest', () => {
    expect(compareSets(set(0, 12), set(0, 11))).toBe('won')
    expect(compareSets(set(5, 6), set(0, 11))).toBe('won')
    expect(compareSets(set(0, 11), set(5, 6))).toBe('lost')
  })
})

describe('buildDuel', () => {
  it('ne compte pas les séries sans adversaire', () => {
    const previous = [set(60, 10), set(60, 9)]
    const exercises = [{ libraryExerciseId: 'a', sets: [set(60, 11), set(60, 8), set(60, 8)] }]

    expect(buildDuel(exercises, () => previous)).toEqual({
      rounds: ['won', 'lost'],
      won: 1,
      lost: 1,
      result: 'tied',
    })
  })

  it('n’existe pas sans rien à comparer', () => {
    expect(buildDuel([{ libraryExerciseId: 'a', sets: [set(60, 8)] }], () => null)).toBeNull()
  })
})

describe('buildDuelHistory', () => {
  it('compare chaque séance à la fois d’avant, quel que soit l’ordre du journal', () => {
    const log = [
      session(9, [set(65, 8)]),
      session(1, [set(60, 8)]),
      session(5, [set(62.5, 8)]),
      session(3, [set(55, 8)]),
    ]

    const duels = buildDuelHistory(log)

    expect(duels.map(({ entryId, result }) => `${entryId} ${result}`)).toEqual([
      's3 lost',
      's5 won',
      's9 won',
    ])
    expect(countWinStreak(duels)).toBe(2)
  })

  it('compte toutes les victoires quand il n’y a jamais eu de défaite', () => {
    expect(
      countWinStreak(buildDuelHistory([session(1, [set(60, 8)]), session(2, [set(60, 9)])])),
    ).toBe(1)
    expect(countWinStreak([])).toBe(0)
  })
})
