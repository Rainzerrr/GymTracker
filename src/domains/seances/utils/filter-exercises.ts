import type { LibraryExercise } from '../types/library-exercise'
import type { MuscleGroup } from '../types/muscle-group'
import { getEquipmentLabel } from './get-equipment-label'
import { getExerciseName } from './get-exercise-name'
import { getMuscleLabel } from './get-muscle-label'

export type MuscleFilter = MuscleGroup | 'all'

const DIACRITICS = /\p{Diacritic}/gu
const WORD_SEPARATORS = /[^a-z0-9]+/

// « Développé » et « developpe » doivent donner les mêmes résultats.
const toWords = (text: string): string[] =>
  text.normalize('NFD').replace(DIACRITICS, '').toLowerCase().split(WORD_SEPARATORS).filter(Boolean)

const getSearchableWords = ({ id, name, equipment, muscleGroup }: LibraryExercise) =>
  toWords(
    [getExerciseName(id, name), getEquipmentLabel(equipment), getMuscleLabel(muscleGroup)].join(
      ' ',
    ),
  )

// Chaque mot tapé doit commencer un mot du nom (« dos » ne donne pas « abdos »), le matériel ou le muscle, dans n'importe quel ordre.
export const filterExercises = (
  exercises: LibraryExercise[],
  search: string,
  muscleFilter: MuscleFilter,
): LibraryExercise[] => {
  const searchedWords = toWords(search)

  return exercises.filter((exercise) => {
    if (muscleFilter !== 'all' && exercise.muscleGroup !== muscleFilter) {
      return false
    }

    const words = searchedWords.length > 0 ? getSearchableWords(exercise) : []

    return searchedWords.every((searched) => words.some((word) => word.startsWith(searched)))
  })
}
