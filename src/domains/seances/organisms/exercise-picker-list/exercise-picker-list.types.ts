import type { IconName } from '@shared/atoms/icon'
import type { LibraryExercise } from '../../types/library-exercise'
import type { MuscleGroup } from '../../types/muscle-group'

export type ExercisePickerListProps = {
  onSelect: (exercise: LibraryExercise) => void
  // Filtre déjà choisi à l'ouverture, par exemple le muscle de l'exercice à remplacer
  initialMuscleGroup?: MuscleGroup
  // Repère à droite de chaque ligne : « plus » pour ajouter, « swap » pour remplacer…
  actionIcon?: IconName
}
