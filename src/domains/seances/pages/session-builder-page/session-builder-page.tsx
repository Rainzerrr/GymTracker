import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { Button } from '@shared/atoms/button'
import { BackHeader } from '@shared/molecules/back-header'
import { PageTemplate } from '@shared/templates/page-template'
import { useGoBack } from '@shared/hooks/use-go-back'
import { useLeaveGuard } from '../../hooks/use-leave-guard'
import { useSessionBuilder } from '../../hooks/use-session-builder'
import { NEW_SESSION_ID } from '../../hooks/use-session-draft'
import { SessionNameField } from '../../molecules/session-name-field'
import { ExerciseSettingsSheet } from '../../organisms/exercise-settings-sheet'
import { LeaveConfirmSheet } from '../../organisms/leave-confirm-sheet'
import { SessionExerciseList } from '../../organisms/session-exercise-list'
import { SessionBuilderFooter } from './session-builder-footer'
import { SessionSummary } from './session-summary'
import './session-builder-page.scss'

const PICKER_PATH = '/seances/exercices'

export const SessionBuilderPage = () => {
  const { sessionId = NEW_SESSION_ID } = useParams<{ sessionId: string }>()
  const navigate = useNavigate()
  const goBack = useGoBack('/seances')
  const { t } = useTranslation('seances')
  const { t: tCommon } = useTranslation('common')
  const builder = useSessionBuilder(sessionId)
  const { draft, isDirty, openExerciseIndex } = builder
  const guard = useLeaveGuard({ isDirty, allowedPathPrefix: PICKER_PATH })
  const canSave = draft.name.trim() !== '' || draft.exercises.length > 0

  if (!builder.exists) {
    return <Navigate to="/seances" replace />
  }

  const handleSave = () => {
    if (!guard.release()) {
      return
    }

    builder.save()

    if (builder.isNew) {
      void navigate('/seances', { replace: true })
    } else {
      goBack()
    }
  }

  const handleSaveAndLeave = () => {
    builder.save()
    guard.leave()
  }

  const handleDiscard = () => {
    builder.discard()
    guard.leave()
  }

  return (
    <PageTemplate
      header={
        <BackHeader
          onBack={goBack}
          action={
            <Button label={tCommon('actions.save')} disabled={!canSave} onClick={handleSave} />
          }
        />
      }
      footer={
        <SessionBuilderFooter
          removedExercise={builder.removedExercise}
          hasExercises={draft.exercises.length > 0}
          onUndo={builder.undoRemoval}
        />
      }
    >
      <div className="session-builder-page">
        <SessionNameField name={draft.name} onChange={builder.setName} />
        <SessionSummary sessionId={sessionId} draft={draft} isDirty={isDirty} />
      </div>
      <SessionExerciseList
        exercises={draft.exercises}
        onReorder={builder.setExercises}
        onSelect={builder.openExercise}
      />
      <Button
        label={t('builder.addExercise')}
        icon="plus"
        variant="dashed"
        fullWidth
        onClick={() => void navigate(PICKER_PATH, { state: { returnTo: sessionId } })}
      />
      {openExerciseIndex !== -1 && (
        <ExerciseSettingsSheet
          exercises={draft.exercises}
          exerciseIndex={openExerciseIndex}
          onChange={builder.setExercises}
          onRemove={builder.removeOpenExercise}
          onClose={builder.closeExercise}
        />
      )}
      {guard.isBlocked && (
        <LeaveConfirmSheet
          canSave={canSave}
          onSave={handleSaveAndLeave}
          onDiscard={handleDiscard}
          onStay={guard.stay}
        />
      )}
    </PageTemplate>
  )
}
