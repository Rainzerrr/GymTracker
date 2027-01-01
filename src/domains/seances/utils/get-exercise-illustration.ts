import type { IconName } from '@shared/atoms/icon'
import { EXERCISE_ILLUSTRATIONS } from '../data/exercise-illustrations'
import { getLibraryExercise } from '../hooks/use-exercise-library'

const EQUIPMENT_ICONS: Record<string, IconName> = {
  Barre: 'barbell',
  'Barre hexagonale': 'barbell',
  Haltères: 'dumbbell',
  Kettlebell: 'kettlebell',
  Lest: 'kettlebell',
  Machine: 'machine',
  Poulie: 'cable',
}

export type ExerciseIllustration = { imageUrl: string | null; icon: IconName }

export const getExerciseIllustration = (libraryExerciseId: string): ExerciseIllustration => {
  const fileName = EXERCISE_ILLUSTRATIONS[libraryExerciseId]
  const equipment = getLibraryExercise(libraryExerciseId)?.equipment ?? ''

  return {
    imageUrl: fileName ? `/images/athletes/${fileName}.webp` : null,
    icon: EQUIPMENT_ICONS[equipment] ?? 'bodyweight',
  }
}
