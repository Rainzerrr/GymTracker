import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { Icon } from '@shared/atoms/icon'
import { ListRow } from '@shared/molecules/list-row'
import type { LiveExercise } from '../../types/live-session'
import { getProgressLabel } from '../../utils/get-progress-label'
import { isExerciseComplete } from '../../utils/live-session/live-exercise'

type OutlineRowProps = {
  exercise: LiveExercise
  isCurrent: boolean
  handle: ReactNode
  onSelect: () => void
}

export const OutlineRow = ({ exercise, isCurrent, handle, onSelect }: OutlineRowProps) => {
  const { t } = useTranslation('seanceActive')
  const { libraryExerciseId, name } = exercise
  const isComplete = isExerciseComplete(exercise)
  const subtitle = getProgressLabel(t, exercise, isCurrent)

  return (
    <ListRow
      title={getExerciseName(libraryExerciseId, name)}
      subtitle={subtitle}
      leading={<ExerciseThumbnail exerciseId={libraryExerciseId} />}
      trailing={isComplete ? <Icon name="check" /> : undefined}
      variant={isCurrent ? 'accent' : 'surface'}
      action={handle}
      onClick={onSelect}
    />
  )
}
