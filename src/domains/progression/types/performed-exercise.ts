import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'

export type PerformedExercise = {
  // Place dans la séance enregistrée, pour la corriger
  index: number
  exerciseId: string
  name: string
  sets: SetLogEntry[]
  note?: string
}
