import { useTranslation } from 'react-i18next'
import { ActionButton } from '@shared/molecules/action-button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { formatRelativeDays } from '@shared/utils/date/format-relative-days'
import { SessionPreviewRow } from '../../molecules/session-preview-row'
import type { SessionPreviewSheetProps } from './session-preview-sheet.types'
import './session-preview-sheet.scss'

export const SessionPreviewSheet = ({
  preview,
  startLabel,
  onStart,
  onClose,
}: SessionPreviewSheetProps) => {
  const { t } = useTranslation('home')
  const { t: tSessions } = useTranslation('seances')
  const { title, exercises, muscleGroups, durationMinutes, lastDoneAt } = preview

  const summary = t('preview.summary', { duration: durationMinutes, count: exercises.length })
  const muscles = muscleGroups.map((group) => tSessions(`muscleGroups.${group}`)).join(', ')
  const lastDone = lastDoneAt
    ? t('preview.lastDone', { when: formatRelativeDays(new Date(lastDoneAt)) })
    : t('preview.neverDone')

  return (
    <BottomSheet title={title} subtitle={summary} onClose={onClose}>
      <div className="session-preview-sheet__facts">
        {muscles && <p>{muscles}</p>}
        <p>{lastDone}</p>
      </div>
      <ol className="session-preview-sheet__exercises">
        {exercises.map((exercise) => (
          <li key={exercise.id}>
            <SessionPreviewRow exercise={exercise} />
          </li>
        ))}
      </ol>
      {startLabel && (
        <div className="session-preview-sheet__start">
          <ActionButton icon="play" label={startLabel} onClick={onStart} />
        </div>
      )}
    </BottomSheet>
  )
}
