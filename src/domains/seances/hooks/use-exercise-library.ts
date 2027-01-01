import { useState } from 'react'
import exerciseLibraryData from '../data/exercise-library.json'
import type { LibraryExercise } from '../types/library-exercise'
import { filterExercises } from '../utils/filter-exercises'
import type { MuscleFilter } from '../utils/filter-exercises'

const library = exerciseLibraryData as LibraryExercise[]

export const useExerciseLibrary = (initialMuscleFilter: MuscleFilter = 'all') => {
  const [search, setSearch] = useState('')
  const [muscleFilter, setMuscleFilter] = useState(initialMuscleFilter)

  return {
    totalCount: library.length,
    results: filterExercises(library, search, muscleFilter),
    search,
    setSearch,
    muscleFilter,
    setMuscleFilter,
  }
}

export const getLibraryExercise = (id: string): LibraryExercise | undefined =>
  library.find((exercise) => exercise.id === id)
