import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import type { SessionPreview } from '../../hooks/use-session-preview'
import { formatLastSets, formatNextTarget } from '../../utils/format-exercise-history'
import './session-preview-row.scss'

type SessionPreviewRowProps = {
  exercise: SessionPreview['exercises'][number]
}

export const SessionPreviewRow = ({ exercise }: SessionPreviewRowProps) => {
  const { t } = useTranslation('home')
  const { libraryExerciseId, name, target, rest, lastSets, nextTarget, isBodyweight } = exercise
  const history = lastSets ? formatLastSets(t, lastSets) : t('preview.firstTime')

  return (
    <ListRow
      leading={<ExerciseThumbnail exerciseId={libraryExerciseId} />}
      title={name}
      subtitle={t('preview.exercise', { target, rest })}
      meta={
        <>
          {nextTarget && (
            <span className="session-preview-row__target">
              {formatNextTarget(t, nextTarget, isBodyweight)}
            </span>
          )}
          <span className="session-preview-row__history">{history}</span>
        </>
      }
    />
  )
}
