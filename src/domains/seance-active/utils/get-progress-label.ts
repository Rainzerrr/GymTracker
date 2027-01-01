import type { TFunction } from 'i18next'
import { formatTarget } from '@domains/seances/utils/format-exercise-target'
import type { LiveExercise } from '../types/live-session'
import { isExerciseComplete } from './live-session/live-exercise'

// « 4 séries faites », « 1 sur 4, en cours », ou l'objectif d'un exercice pas encore commencé.
export const getProgressLabel = (
  t: TFunction<'seanceActive'>,
  exercise: LiveExercise,
  isCurrent: boolean,
): string => {
  const { sets, setCount, targetLabel } = exercise
  const progress = { done: sets.length, total: setCount }

  if (isExerciseComplete(exercise)) {
    return t('outline.done', { count: sets.length })
  }

  if (isCurrent) {
    return t('outline.ongoing', progress)
  }

  return sets.length > 0
    ? t('outline.started', progress)
    : formatTarget(targetLabel.replace(/^\d+/, String(setCount)))
}
