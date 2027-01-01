import { useTranslation } from 'react-i18next'
import { DragHandle } from '@domains/seances/atoms/drag-handle'
import type { DragHandleProps } from '@domains/seances/atoms/drag-handle'
import { Icon } from '@shared/atoms/icon'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { OutlineRow } from '../../molecules/outline-row'
import type { LiveExercise } from '../../types/live-session'
import { isExerciseComplete } from '../../utils/live-session/live-exercise'
import './outline-group.scss'

type OutlineGroupProps = {
  exercises: LiveExercise[]
  handleProps: Omit<DragHandleProps, 'label'>
}

// Un exercice seul, ou un superset encadré qui se déplace d'un bloc.
export const OutlineGroup = ({ exercises, handleProps }: OutlineGroupProps) => {
  const { t } = useTranslation('seanceActive')
  const { session, apply } = useLiveSessionContext()
  const isSuperset = exercises.length > 1
  const isDone = exercises.every(isExerciseComplete)

  const handle = (
    <DragHandle label={t('outline.move', { name: exercises[0].name })} {...handleProps} />
  )
  const rows = exercises.map((exercise) => (
    <OutlineRow
      key={exercise.id}
      exercise={exercise}
      isCurrent={exercise.id === session.currentExerciseId}
      onSelect={() => apply((current) => ({ ...current, currentExerciseId: exercise.id }))}
      handle={isSuperset || isDone ? null : handle}
    />
  ))

  if (!isSuperset) {
    return rows
  }

  return (
    <div className="outline-group">
      <div className="outline-group__header">
        <Icon name="link" size="sm" />
        {t('outline.superset')}
        <span className="outline-group__handle">{handle}</span>
      </div>
      {rows}
    </div>
  )
}
