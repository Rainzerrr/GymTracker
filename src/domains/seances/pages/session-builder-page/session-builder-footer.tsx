import { useTranslation } from 'react-i18next'
import { UndoNotice } from '../../molecules/undo-notice'
import type { SessionExercise } from '../../types/session-exercise'
import { getExerciseName } from '../../utils/get-exercise-name'

type SessionBuilderFooterProps = {
  removedExercise: SessionExercise | undefined
  hasExercises: boolean
  onUndo: () => void
}

export const SessionBuilderFooter = ({
  removedExercise,
  hasExercises,
  onUndo,
}: SessionBuilderFooterProps) => {
  const { t } = useTranslation('seances')

  if (removedExercise) {
    const name = getExerciseName(removedExercise.libraryExerciseId, removedExercise.name)

    return <UndoNotice message={t('builder.removed', { name })} onUndo={onUndo} />
  }

  return hasExercises ? <p className="session-builder-page__hint">{t('builder.hint')}</p> : null
}
