import type { ExercisePickerListProps } from '../exercise-picker-list'

export type ExercisePickerSheetProps = ExercisePickerListProps & {
  title: string
  onClose: () => void
}
