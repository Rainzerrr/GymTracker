import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import type { LiveSession } from '../../types/live-session'
import { buildLoggedExercises } from '../build-logged-exercises'

export const toLoggedExercises = ({ exercises }: LiveSession) =>
  buildLoggedExercises(
    exercises.map((exercise) => ({
      ...exercise,
      muscleGroup: getLibraryExercise(exercise.libraryExerciseId)?.muscleGroup,
    })),
    exercises.map(({ sets }) => sets),
  )
