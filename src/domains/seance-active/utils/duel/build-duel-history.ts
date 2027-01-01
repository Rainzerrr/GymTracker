import type { Duel } from '../../types/duel'
import type { SessionLogEntry } from '../../types/session-log-entry'
import type { SetLogEntry } from '../../types/set-log-entry'
import { buildDuel } from './build-duel'

export type PastDuel = Duel & { entryId: string; completedAt: string }

// Rejoue tout l'historique : chaque séance contre la fois d'avant, exercice par exercice.
export const buildDuelHistory = (sessionLog: SessionLogEntry[]): PastDuel[] => {
  const previousSets = new Map<string, SetLogEntry[]>()
  const chronological = [...sessionLog].sort(
    (a, b) => new Date(a.completedAt).getTime() - new Date(b.completedAt).getTime(),
  )

  return chronological.flatMap(({ id, completedAt, exercises }) => {
    const duel = buildDuel(exercises, (exerciseId) => previousSets.get(exerciseId) ?? null)

    exercises
      .filter(({ sets }) => sets.length > 0)
      .forEach(({ libraryExerciseId, sets }) => previousSets.set(libraryExerciseId, sets))

    return duel ? [{ ...duel, entryId: id, completedAt }] : []
  })
}

// Victoires d'affilée, en partant de la séance la plus récente.
export const countWinStreak = (duels: PastDuel[]): number => {
  const lastSetback = duels.findLastIndex(({ result }) => result !== 'won')

  return duels.length - 1 - lastSetback
}
