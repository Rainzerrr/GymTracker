import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useLeaveGuard } from '@domains/seances/hooks/use-leave-guard'
import { LeaveConfirmSheet } from '@domains/seances/organisms/leave-confirm-sheet'
import { Button } from '@shared/atoms/button'
import { Icon } from '@shared/atoms/icon'
import { BackHeader } from '@shared/molecules/back-header'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { PageTemplate } from '@shared/templates/page-template'
import { useGoBack } from '@shared/hooks/use-go-back'
import { formatWeekdayDate } from '@shared/utils/date/format-date-label'
import { useSessionLogEditor } from '../../hooks/use-session-log-editor'
import { DurationField } from '../../molecules/duration-field'
import { LogExerciseCard } from '../../organisms/log-exercise-card'
import { LogSheets } from '../../organisms/log-sheets'
import type { LogSheet } from '../../organisms/log-sheets'
import './session-log-page.scss'

export const SessionLogPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>()
  const [searchParams] = useSearchParams()
  const goBack = useGoBack('/')
  const { t } = useTranslation('seanceActive')
  const [sheet, setSheet] = useState<LogSheet | null>(null)
  const log = useSessionLogEditor({
    sessionId,
    dateIso: searchParams.get('date') ?? undefined,
    entryId: searchParams.get('entry') ?? undefined,
  })

  const { name, date, isRecorded, canEdit, canSave, editor, save } = log
  const guard = useLeaveGuard({ isDirty: log.isDirty })

  if (!canEdit || !name) {
    return <Navigate to="/" replace />
  }

  const handleSave = () => {
    if (guard.release()) {
      save()
      goBack()
    }
  }

  const handleSaveAndLeave = () => {
    save()
    guard.leave()
  }

  return (
    <PageTemplate
      header={
        <BackHeader
          onBack={goBack}
          action={
            <Button
              label={t('log.save')}
              variant="accent"
              disabled={!canSave}
              onClick={handleSave}
            />
          }
        />
      }
    >
      <ScreenTitle
        title={name}
        subtitle={t(isRecorded ? 'log.recorded' : 'log.forgotten', {
          date: formatWeekdayDate(date),
        })}
      />
      {!isRecorded && (
        <p className="session-log-page__notice">
          <Icon name="timer" />
          {t('log.prefilled')}
        </p>
      )}
      <DurationField minutes={log.durationMinutes} onChange={log.setDurationMinutes} />
      {editor.exercises.map((exercise, exerciseIndex) => (
        <LogExerciseCard
          key={`${exercise.libraryExerciseId}-${exerciseIndex}`}
          exercise={exercise}
          onOpenOptions={() => setSheet({ kind: 'options', exerciseIndex })}
          onOpenSet={(setIndex) => setSheet({ kind: 'set', exerciseIndex, setIndex })}
          onAddSet={() => editor.addSet(exerciseIndex)}
        />
      ))}
      <Button
        label={t('log.addExercise')}
        icon="plus"
        variant="dashed"
        size="lg"
        fullWidth
        onClick={() => setSheet({ kind: 'add' })}
      />
      <LogSheets sheet={sheet} editor={editor} onOpen={setSheet} onClose={() => setSheet(null)} />
      {guard.isBlocked && (
        <LeaveConfirmSheet
          canSave={canSave}
          onSave={handleSaveAndLeave}
          onDiscard={guard.leave}
          onStay={guard.stay}
        />
      )}
    </PageTemplate>
  )
}
