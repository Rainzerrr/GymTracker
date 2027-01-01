import type { BodyWeightEntry } from '../../utils/body-weight-history'

export type BodyWeightSheetProps = {
  bodyWeightKg: number
  history: BodyWeightEntry[]
  onRecord: (kg: number) => void
  onRemoveEntry: (recordedAt: string) => void
  onClose: () => void
}
