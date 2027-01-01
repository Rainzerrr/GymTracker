import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { ListRow } from '@shared/molecules/list-row'
import { DragHandle } from '../../atoms/drag-handle'
import { useDragReorder } from '../../hooks/use-drag-reorder'
import { ExerciseThumbnail } from '../../molecules/exercise-thumbnail'
import { SortableItem } from '../../molecules/sortable-item'
import type { SessionExercise } from '../../types/session-exercise'
import { formatRest, formatTarget } from '../../utils/format-exercise-target'
import { getExerciseName } from '../../utils/get-exercise-name'
import { groupExercisesBySuperset } from '../../utils/group-exercises-by-superset'
import { moveExercise, stepExercise } from '../../utils/superset-order'
import './session-exercise-list.scss'

type SessionExerciseListProps = {
  exercises: SessionExercise[]
  onReorder: (exercises: SessionExercise[]) => void
  onSelect: (exerciseId: string) => void
}

export const SessionExerciseList = ({
  exercises,
  onReorder,
  onSelect,
}: SessionExerciseListProps) => {
  const { t } = useTranslation('seances')
  const { getItemProps, getHandleProps } = useDragReorder({
    onMove: (from, to) => onReorder(moveExercise(exercises, from, to)),
    onStep: (index, direction) => onReorder(stepExercise(exercises, index, direction) ?? exercises),
  })

  const renderExercise = (exercise: SessionExercise) => {
    const index = exercises.indexOf(exercise)
    const name = getExerciseName(exercise.libraryExerciseId, exercise.name)

    return (
      <SortableItem key={exercise.id} {...getItemProps(index)}>
        <ListRow
          leading={<ExerciseThumbnail exerciseId={exercise.libraryExerciseId} />}
          title={name}
          subtitle={`${formatTarget(exercise.targetLabel)}, ${formatRest(exercise.restLabel)}`}
          action={<DragHandle label={t('builder.move', { name })} {...getHandleProps(index)} />}
          onClick={() => onSelect(exercise.id)}
        />
      </SortableItem>
    )
  }

  const groups = groupExercisesBySuperset(exercises)

  return (
    <ul className="session-exercise-list">
      {groups.map((group) =>
        group.length === 1 ? (
          renderExercise(group[0])
        ) : (
          <li key={`superset-${group[0].id}`} className="session-exercise-list__superset">
            <p className="session-exercise-list__superset-label">
              <Icon name="link" size="sm" />
              {t('builder.superset')}
            </p>
            <ul className="session-exercise-list__members">{group.map(renderExercise)}</ul>
          </li>
        ),
      )}
    </ul>
  )
}
