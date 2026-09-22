import type { LibraryExercise } from '../../types/library-exercise'

export type ExercisePickerSheetProps = {
  title: string
  onSelect: (exercise: LibraryExercise) => void
  onClose: () => void
}
