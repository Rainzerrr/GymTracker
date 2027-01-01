import type { KeyboardEvent, PointerEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { OutlineRow } from '../../molecules/outline-row'
import type { LiveExercise } from '../../types/live-session'
import { moveExercise } from '../../utils/live-session/order-actions'
import { isExerciseComplete } from '../../utils/live-session/live-exercise'
import './outline-group.scss'

type OutlineGroupProps = {
  exercises: LiveExercise[]
  onDragStart: (event: PointerEvent) => void
}

const KEY_DIRECTIONS: Record<string, 1 | -1> = { ArrowUp: -1, ArrowDown: 1 }

// Un exercice seul, ou un superset encadré qui se déplace d'un bloc.
export const OutlineGroup = ({ exercises, onDragStart }: OutlineGroupProps) => {
  const { t } = useTranslation('seanceActive')
  const { session, apply } = useLiveSessionContext()
  const isSuperset = exercises.length > 1
  const isDone = exercises.every(isExerciseComplete)

  const handleKeyDown = (event: KeyboardEvent) => {
    const direction = KEY_DIRECTIONS[event.key]

    if (direction) {
      event.preventDefault()
      apply((current) => moveExercise(current, exercises[0].id, direction))
    }
  }

  const handle = (
    <button
      type="button"
      className="outline-group__handle"
      aria-label={t('outline.move', { name: exercises[0].name })}
      onPointerDown={onDragStart}
      onKeyDown={handleKeyDown}
    >
      <Icon name="grip" />
    </button>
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
        {handle}
      </div>
      {rows}
    </div>
  )
}
