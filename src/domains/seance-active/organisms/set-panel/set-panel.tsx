import { useTranslation } from 'react-i18next'
import { Panel } from '@shared/atoms/panel'
import { ActionButton } from '@shared/molecules/action-button'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseDetails } from '../../hooks/use-exercise-details'
import { formatSet } from '../../utils/format-set'
import {
  getCurrentExercise,
  isExerciseComplete,
  isSessionFinished,
} from '../../utils/live-session/live-exercise'
import { SetFields } from '../set-fields'
import { SetTrack } from '../set-track'

export const SetPanel = () => {
  const { t } = useTranslation('seanceActive')
  const { session, updateDraft, validate, openSheet } = useLiveSessionContext()
  const exercise = getCurrentExercise(session)
  const { isBodyweight, weightIncrement, targetLabel } = useExerciseDetails(exercise)
  const validateLabel = isExerciseComplete(exercise)
    ? t('validate.extra')
    : t('validate.set', { number: exercise.sets.length + 1 })

  return (
    <Panel>
      <SetTrack />
      <SetFields
        value={session.draft}
        isBodyweight={isBodyweight}
        weightIncrement={weightIncrement}
        target={targetLabel}
        onChange={updateDraft}
      />
      {isSessionFinished(session) ? (
        <ActionButton
          label={t('finish.save')}
          icon="check"
          onClick={() => openSheet({ kind: 'finish' })}
        />
      ) : (
        <ActionButton
          label={validateLabel}
          icon="check"
          detail={formatSet(t, session.draft)}
          onClick={validate}
        />
      )}
    </Panel>
  )
}
