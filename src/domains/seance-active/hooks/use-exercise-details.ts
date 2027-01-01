import { useTranslation } from 'react-i18next'
import { getExerciseIllustration } from '@domains/seances/utils/get-exercise-illustration'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import type { LiveExercise } from '../types/live-session'
import { deriveExerciseDetails } from '../utils/derive-active-exercises'
import { formatRepTarget } from '../utils/format-rep-target'
import { formatSet } from '../utils/format-set'
import { useExerciseHistory } from './use-exercise-history'

// Tout ce que l'écran affiche d'un exercice de la séance en cours.
export const useExerciseDetails = (exercise: LiveExercise) => {
  const { t } = useTranslation('seanceActive')
  const { lastSetsFor } = useExerciseHistory()
  const details = deriveExerciseDetails(exercise)
  const lastSets = lastSetsFor(exercise.libraryExerciseId) ?? []
  // On compare à la même série que la dernière fois
  const comparableSet = lastSets[exercise.sets.length] ?? lastSets[lastSets.length - 1]

  return {
    ...details,
    name: getExerciseName(exercise.libraryExerciseId, exercise.name),
    targetLabel: formatRepTarget(t, details.repRange),
    illustration: getExerciseIllustration(exercise.libraryExerciseId),
    lastTimeLabel: comparableSet
      ? t('lastTime', { set: formatSet(t, comparableSet) })
      : t('firstTime'),
  }
}
