import { useTranslation } from 'react-i18next'
import { ActionButton } from '@shared/molecules/action-button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseDetails } from '../../hooks/use-exercise-details'
import { formatSet } from '../../utils/format-set'
import { getCurrentExercise } from '../../utils/live-session/live-exercise'
import { SetFields } from '../set-fields'

// Prépare la série suivante pendant le repos, sans l'arrêter.
export const LiveDraftSheet = () => {
  const { t } = useTranslation('seanceActive')
  const { session, updateDraft, closeSheet } = useLiveSessionContext()
  const exercise = getCurrentExercise(session)
  const { name, isBodyweight, weightIncrement, targetLabel } = useExerciseDetails(exercise)

  return (
    <BottomSheet
      title={t('set.title', { number: exercise.sets.length + 1 })}
      subtitle={name}
      onClose={closeSheet}
    >
      <SetFields
        value={session.draft}
        isBodyweight={isBodyweight}
        weightIncrement={weightIncrement}
        target={targetLabel}
        onChange={updateDraft}
      />
      <ActionButton
        label={t('rest.adjust')}
        icon="check"
        detail={formatSet(t, session.draft)}
        onClick={closeSheet}
      />
    </BottomSheet>
  )
}
