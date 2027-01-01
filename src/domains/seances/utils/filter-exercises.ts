import type { LibraryExercise } from '../types/library-exercise'
import type { MuscleGroup } from '../types/muscle-group'
import { getEquipmentLabel } from './get-equipment-label'
import { getExerciseName } from './get-exercise-name'
import { getMuscleLabel } from './get-muscle-label'

export type MuscleFilter = MuscleGroup | 'all'

const DIACRITICS = /\p{Diacritic}/gu

// « Développé » et « developpe » doivent donner les mêmes résultats.
const normalize = (text: string) => text.normalize('NFD').replace(DIACRITICS, '').toLowerCase()

const getSearchableText = ({ id, name, equipment, muscleGroup }: LibraryExercise) =>
  normalize(
    [getExerciseName(id, name), getEquipmentLabel(equipment), getMuscleLabel(muscleGroup)].join(
      ' ',
    ),
  )

// Chaque mot tapé doit se retrouver dans le nom, le matériel ou le muscle, dans n'importe quel ordre.
export const filterExercises = (
  exercises: LibraryExercise[],
  search: string,
  muscleFilter: MuscleFilter,
): LibraryExercise[] => {
  const words = normalize(search).split(/\s+/).filter(Boolean)

  return exercises.filter((exercise) => {
    if (muscleFilter !== 'all' && exercise.muscleGroup !== muscleFilter) {
      return false
    }

    const text = words.length > 0 ? getSearchableText(exercise) : ''

    return words.every((word) => text.includes(word))
  })
}
