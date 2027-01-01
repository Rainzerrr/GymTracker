import { EXERCISE_LIBRARY, getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import type { LiveExercise, LiveSession } from '../types/live-session'
import { suggestAlternatives } from '../utils/live-session/suggest-alternatives'
import { useExerciseHistory } from './use-exercise-history'

// Exercices qui travaillent les mêmes muscles et ne sont pas déjà au programme du jour.
export const useAlternatives = (session: LiveSession, { libraryExerciseId }: LiveExercise) => {
  const { performanceIndex } = useExerciseHistory()
  const exercise = getLibraryExercise(libraryExerciseId)

  return exercise
    ? suggestAlternatives({
        library: EXERCISE_LIBRARY,
        exercise,
        excludedIds: session.exercises.map((planned) => planned.libraryExerciseId),
        knownIds: [...performanceIndex.keys()],
      })
    : []
}
