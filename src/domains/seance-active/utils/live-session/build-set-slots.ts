import type { LiveExercise, SetDraft } from '../../types/live-session'

export type SetSlot = {
  number: number
  status: 'done' | 'current' | 'todo' | 'skipped'
  weight: number
  reps: number
}

const getStatus = (index: number, doneCount: number, skippedFrom: number): SetSlot['status'] => {
  if (index < doneCount) {
    return 'done'
  }

  if (index >= skippedFrom) {
    return 'skipped'
  }

  return index === doneCount ? 'current' : 'todo'
}

// Les séries d'un exercice dans l'ordre d'affichage. Passer une série, c'est en faire une de moins :
// elle est barrée au bout, et les numéros restent ceux des séries vraiment faites.
export const buildSetSlots = (
  { sets, skippedSets, setCount }: LiveExercise,
  draft: SetDraft,
): SetSlot[] => {
  const length = Math.max(setCount, sets.length + skippedSets)

  return Array.from({ length }, (_unused, index) => {
    const { weight, reps } = sets[index] ?? draft
    const status = getStatus(index, sets.length, length - skippedSets)

    return { number: index + 1, status, weight, reps }
  })
}
