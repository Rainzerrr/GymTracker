import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'

export type PerformedExerciseCardProps = {
  exerciseId: string
  name: string
  sets: SetLogEntry[]
  note?: string
  onOpenCurve: () => void
  onReplace: () => void
  // Absents quand les séries de cette séance ne peuvent pas être corrigées
  onEditSet: (setIndex: number) => void
  onAddSet: () => void
}
