import { useState } from 'react'
import exerciseLibraryData from '../data/exercise-library.json'
import type { LibraryExercise } from '../types/library-exercise'
import { filterExercises } from '../utils/filter-exercises'
import type { MuscleFilter } from '../utils/filter-exercises'

export const EXERCISE_LIBRARY = exerciseLibraryData as LibraryExercise[]

export const useExerciseLibrary = (initialMuscleFilter: MuscleFilter = 'all') => {
  const [search, setSearch] = useState('')
  const [muscleFilter, setMuscleFilter] = useState(initialMuscleFilter)

  return {
    totalCount: EXERCISE_LIBRARY.length,
    results: filterExercises(EXERCISE_LIBRARY, search, muscleFilter),
    search,
    setSearch,
    muscleFilter,
    setMuscleFilter,
  }
}

export const getLibraryExercise = (id: string): LibraryExercise | undefined =>
  EXERCISE_LIBRARY.find((exercise) => exercise.id === id)
