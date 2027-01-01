import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { ExercisePickerList } from '../exercise-picker-list'
import type { ExercisePickerSheetProps } from './exercise-picker-sheet.types'

export const ExercisePickerSheet = ({ title, onClose, ...listProps }: ExercisePickerSheetProps) => (
  <BottomSheet title={title} onClose={onClose}>
    <ExercisePickerList {...listProps} />
  </BottomSheet>
)
