import { computeE1rm } from '@domains/progression/utils/compute-e1rm'
import type { DuelRound } from '../../types/duel'

type ComparableSet = { weight: number; reps: number }

// Avec charge contre sans charge (tractions lestées), c'est la charge qui départage.
const getStrength = ({ weight, reps }: ComparableSet, isLoadDecisive: boolean) =>
  isLoadDecisive ? weight : computeE1rm(weight, reps)

export const compareSets = (set: ComparableSet, previous: ComparableSet): DuelRound => {
  const isLoadDecisive = set.weight > 0 !== previous.weight > 0
  const gap = getStrength(set, isLoadDecisive) - getStrength(previous, isLoadDecisive)

  if (gap === 0) {
    return 'tied'
  }

  return gap > 0 ? 'won' : 'lost'
}
