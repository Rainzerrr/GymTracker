import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { useExerciseLibrary } from '../../hooks/use-exercise-library'
import { ExercisePickerList } from '../exercise-picker-list'
import type { ExercisePickerSheetProps } from './exercise-picker-sheet.types'

export const ExercisePickerSheet = ({ title, onSelect, onClose }: ExercisePickerSheetProps) => {
  const { results, totalCount, search, setSearch, muscleGroup, setMuscleGroup } =
    useExerciseLibrary()

  return (
    <BottomSheet title={title} onClose={onClose}>
      <ExercisePickerList
        results={results}
        totalCount={totalCount}
        search={search}
        onSearchChange={setSearch}
        muscleGroup={muscleGroup}
        onMuscleGroupChange={setMuscleGroup}
        onSelect={onSelect}
      />
    </BottomSheet>
  )
}
