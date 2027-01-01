import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { Icon } from '@shared/atoms/icon'
import { IconButton } from '@shared/atoms/icon-button'
import type { EditableExercise } from '../../types/editable-exercise'
import { formatRir, formatSet } from '../../utils/format-set'
import './log-exercise-card.scss'

type LogExerciseCardProps = {
  exercise: EditableExercise
  onOpenOptions: () => void
  onOpenSet: (setIndex: number) => void
  onAddSet: () => void
}

export const LogExerciseCard = ({
  exercise,
  onOpenOptions,
  onOpenSet,
  onAddSet,
}: LogExerciseCardProps) => {
  const { t } = useTranslation('seanceActive')
  const name = getExerciseName(exercise.libraryExerciseId, exercise.name)

  return (
    <article className="log-exercise-card">
      <header className="log-exercise-card__header">
        <ExerciseThumbnail exerciseId={exercise.libraryExerciseId} />
        <h2 className="log-exercise-card__name">{name}</h2>
        <IconButton
          icon="more"
          variant="quiet"
          size="sm"
          label={t('log.exerciseOptions', { name })}
          onClick={onOpenOptions}
        />
      </header>
      <div className="log-exercise-card__row">
        <ol className="log-exercise-card__sets">
          {exercise.sets.map((set, index) => (
            <li key={index}>
              <button
                type="button"
                className="log-exercise-card__set"
                aria-label={t('log.editSet', { number: index + 1, set: formatSet(t, set) })}
                onClick={() => onOpenSet(index)}
              >
                <span className="log-exercise-card__value">{formatSet(t, set)}</span>
                <span className="log-exercise-card__rir">{formatRir(t, set.rir)}</span>
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="log-exercise-card__add"
          aria-label={t('set.add')}
          onClick={onAddSet}
        >
          <Icon name="plus" />
        </button>
      </div>
    </article>
  )
}
