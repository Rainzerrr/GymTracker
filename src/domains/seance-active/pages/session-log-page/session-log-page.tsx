import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { Button } from '@shared/atoms/button'
import { Icon } from '@shared/atoms/icon'
import { BackHeader } from '@shared/molecules/back-header'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { PageTemplate } from '@shared/templates/page-template'
import { formatWeekdayDate } from '@shared/utils/date/format-date-label'
import { useSessionLogEditor } from '../../hooks/use-session-log-editor'
import { LogExerciseCard } from '../../organisms/log-exercise-card'
import { LogSheets } from '../../organisms/log-sheets'
import type { LogSheet } from '../../organisms/log-sheets'
import './session-log-page.scss'

export const SessionLogPage = () => {
  const { sessionId } = useParams<{ sessionId: string }>()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { t } = useTranslation('seanceActive')
  const [sheet, setSheet] = useState<LogSheet | null>(null)
  const { name, date, isRecorded, canEdit, canSave, editor, save } = useSessionLogEditor({
    sessionId,
    dateIso: searchParams.get('date') ?? undefined,
    entryId: searchParams.get('entry') ?? undefined,
  })

  if (!canEdit || !name) {
    return <Navigate to="/" replace />
  }

  const goBack = () => navigate(-1)
  const handleSave = () => {
    save()
    goBack()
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
    </PageTemplate>
  )
}
