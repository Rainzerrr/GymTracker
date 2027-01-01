import { useTranslation } from 'react-i18next'
import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import { ExercisePickerSheet } from '@domains/seances/organisms/exercise-picker-sheet'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseSwap } from '../../hooks/use-exercise-swap'
import type { LiveExercise } from '../../types/live-session'

type LiveSearchSheetProps = {
  // Exercice à remplacer ; absent, on en ajoute un
  exercise?: LiveExercise
}

export const LiveSearchSheet = ({ exercise }: LiveSearchSheetProps) => {
  const { t } = useTranslation('seanceActive')
  const { closeSheet } = useLiveSessionContext()
  const handleSelect = useExerciseSwap(exercise)
  const title = exercise
    ? t('search.replaceTitle', { name: getExerciseName(exercise.libraryExerciseId, exercise.name) })
    : t('search.addTitle')

  return (
    <ExercisePickerSheet
      title={title}
      initialMuscleGroup={exercise && getLibraryExercise(exercise.libraryExerciseId)?.muscleGroup}
      actionIcon={exercise ? 'swap' : 'plus'}
      onSelect={handleSelect}
      onClose={closeSheet}
    />
  )
}
