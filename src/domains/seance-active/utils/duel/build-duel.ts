import type { Duel, DuelRound } from '../../types/duel'
import type { SetLogEntry } from '../../types/set-log-entry'
import { compareSets } from './compare-sets'

type PerformedExercise = { libraryExerciseId: string; sets: SetLogEntry[] }
type PreviousSet = { weight: number; reps: number }
type PreviousSetsFor = (libraryExerciseId: string) => PreviousSet[] | null

// Une série en plus, ou un exercice jamais fait, n'a pas d'adversaire : elle ne compte pas.
const playExercise = (
  { libraryExerciseId, sets }: PerformedExercise,
  previousSetsFor: PreviousSetsFor,
): DuelRound[] => {
  const previousSets = previousSetsFor(libraryExerciseId) ?? []

  return sets
    .slice(0, previousSets.length)
    .map((set, index) => compareSets(set, previousSets[index]))
}

// La séance contre la dernière fois, série par série. `null` s'il n'y a rien à comparer.
export const buildDuel = (
  exercises: PerformedExercise[],
  previousSetsFor: PreviousSetsFor,
): Duel | null => {
  const rounds = exercises.flatMap((exercise) => playExercise(exercise, previousSetsFor))

  if (rounds.length === 0) {
    return null
  }

  const won = rounds.filter((round) => round === 'won').length
  const lost = rounds.filter((round) => round === 'lost').length

  if (won === lost) {
    return { rounds, won, lost, result: 'tied' }
  }

  return { rounds, won, lost, result: won > lost ? 'won' : 'lost' }
}
