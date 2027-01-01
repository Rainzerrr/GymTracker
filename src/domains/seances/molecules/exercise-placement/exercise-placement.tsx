import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import type { SessionExercise } from '../../types/session-exercise'
import {
  getSupersetBounds,
  leaveSuperset,
  linkToNext,
  stepExercise,
} from '../../utils/superset-order'
import './exercise-placement.scss'

type ExercisePlacementProps = {
  exercises: SessionExercise[]
  exerciseIndex: number
  onChange: (exercises: SessionExercise[]) => void
}

export const ExercisePlacement = ({
  exercises,
  exerciseIndex,
  onChange,
}: ExercisePlacementProps) => {
  const { t } = useTranslation('seances')
  const lastIndex = exercises.length - 1
  const { start, end } = getSupersetBounds(exercises, exerciseIndex)
  const isInSuperset = start !== end
  const position = { position: exerciseIndex + 1, count: exercises.length }
  const placeHint = isInSuperset ? t('place.inSuperset', position) : t('place.hint', position)
  const movedUp = stepExercise(exercises, exerciseIndex, -1)
  const movedDown = stepExercise(exercises, exerciseIndex, 1)

  return (
    <fieldset className="exercise-placement" aria-label={t('place.label')}>
      <p className="exercise-placement__header">
        <span className="exercise-placement__label">{t('place.label')}</span>
        <span className="exercise-placement__hint" aria-live="polite">
          {placeHint}
        </span>
      </p>
      <div className="exercise-placement__moves">
        <Button
          label={t('place.up')}
          variant="surface"
          fullWidth
          disabled={movedUp === null}
          onClick={() => movedUp && onChange(movedUp)}
        />
        <Button
          label={t('place.down')}
          variant="surface"
          fullWidth
          disabled={movedDown === null}
          onClick={() => movedDown && onChange(movedDown)}
        />
      </div>
      {isInSuperset && (
        <Button
          label={t('place.leaveSuperset')}
          icon="link"
          variant="surface"
          fullWidth
          onClick={() => onChange(leaveSuperset(exercises, exerciseIndex))}
        />
      )}
      {end < lastIndex && (
        <Button
          label={t('place.linkNext')}
          icon="link"
          variant="surface"
          fullWidth
          onClick={() => onChange(linkToNext(exercises, end))}
        />
      )}
      {!isInSuperset && start > 0 && (
        <Button
          label={t('place.linkPrevious')}
          icon="link"
          variant="surface"
          fullWidth
          onClick={() => onChange(linkToNext(exercises, start - 1))}
        />
      )}
    </fieldset>
  )
}
