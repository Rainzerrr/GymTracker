import type { LiveExercise, SetDraft } from '../../types/live-session'

export type SetSlot = {
  number: number
  status: 'done' | 'current' | 'todo' | 'skipped'
  weight: number
  reps: number
}

// Les séries d'un exercice dans l'ordre d'affichage : faites, passées, en cours, à venir.
export const buildSetSlots = (
  { sets, skippedSets, setCount }: LiveExercise,
  draft: SetDraft,
): SetSlot[] => {
  const handled = sets.length + skippedSets

  return Array.from({ length: Math.max(setCount, handled) }, (_unused, index) => {
    const { weight, reps } = sets[index] ?? draft
    const isSkipped = index >= sets.length && index < handled
    const pendingStatus = index === handled ? 'current' : 'todo'
    const status = index < sets.length ? 'done' : isSkipped ? 'skipped' : pendingStatus

    return { number: index + 1, status, weight, reps }
  })
}
