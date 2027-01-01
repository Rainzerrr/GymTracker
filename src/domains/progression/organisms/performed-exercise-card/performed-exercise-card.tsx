import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { Icon } from '@shared/atoms/icon'
import { IconButton } from '@shared/atoms/icon-button'
import { classNames } from '@shared/utils/class-names/class-names'
import { PerformedSet } from '../../molecules/performed-set'
import type { PerformedExerciseCardProps } from './performed-exercise-card.types'
import './performed-exercise-card.scss'

export const PerformedExerciseCard = ({
  exerciseId,
  name,
  sets,
  note,
  onOpenCurve,
  onReplace,
  onEditSet,
  onAddSet,
}: PerformedExerciseCardProps) => {
  const { t } = useTranslation('progression')

  // « 102,5 × 12 » ne tient pas dans un quart de ligne.
  const hasLongValue = sets.some(({ weight }) => String(weight).length > 2)

  return (
    <article className="performed-exercise-card">
      <header className="performed-exercise-card__header">
        <ExerciseThumbnail exerciseId={exerciseId} size="sm" />
        <h2 className="performed-exercise-card__name">{name}</h2>
        <IconButton
          icon="chart"
          label={t('sessionDetail.openCurve', { name })}
          variant="quiet"
          size="sm"
          onClick={onOpenCurve}
        />
        <IconButton
          icon="more"
          label={t('sessionDetail.replace', { name })}
          variant="quiet"
          size="sm"
          onClick={onReplace}
        />
      </header>
      <div className="performed-exercise-card__row">
        <ol
          className={classNames(
            'performed-exercise-card__sets',
            hasLongValue && 'performed-exercise-card__sets--wide',
          )}
        >
          {sets.map((set, index) => (
            <li key={index}>
              <PerformedSet set={set} number={index + 1} onClick={() => onEditSet(index)} />
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="performed-exercise-card__add"
          aria-label={t('sessionDetail.addSet', { name })}
          onClick={onAddSet}
        >
          <Icon name="plus" size="sm" />
        </button>
      </div>
      {note && <p className="performed-exercise-card__note">{note}</p>}
    </article>
  )
}
