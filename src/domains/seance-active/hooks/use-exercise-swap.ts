import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'
import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import { useLiveSessionContext } from '../contexts/live-session-context'
import type { LiveExercise } from '../types/live-session'
import { addExercise, replaceExercise } from '../utils/live-session/exercise-actions'

// Trois séries, l'usage le plus courant ; « + » en ajoute si besoin.
const DEFAULT_TARGET = '3 × 8-12'

const createExerciseId = () => `exercise-${Date.now()}-${Math.round(Math.random() * 100000)}`

// Choix d'un exercice pendant la séance : il remplace celui donné, ou s'ajoute à la fin.
export const useExerciseSwap = (replaced?: LiveExercise) => {
  const { settings } = useAppSettings()
  const { apply, closeSheet } = useLiveSessionContext()

  return (choice: LibraryExercise) => {
    const id = createExerciseId()

    apply((current) =>
      replaced
        ? replaceExercise(current, replaced.id, choice, id)
        : addExercise(current, {
            id,
            libraryExerciseId: choice.id,
            name: choice.name,
            thumbnailUrl: choice.thumbnailUrl,
            targetLabel: DEFAULT_TARGET,
            restLabel: settings.defaultRest,
            linkedToNext: false,
          }),
    )
    closeSheet()
  }
}
