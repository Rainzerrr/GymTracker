import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Athlete } from '@shared/atoms/athlete'
import { Icon } from '@shared/atoms/icon'
import { IconButton } from '@shared/atoms/icon-button'
import { classNames } from '@shared/utils/class-names/class-names'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseDetails } from '../../hooks/use-exercise-details'
import { findGroup, getCurrentExercise } from '../../utils/live-session/live-exercise'
import './exercise-stage.scss'

type ExerciseStageProps = {
  // Repère sous le titre : dernière performance, ou repos en cours
  badge: ReactNode
}

export const ExerciseStage = ({ badge }: ExerciseStageProps) => {
  const { t } = useTranslation('seanceActive')
  const { session, openOutline, openSheet } = useLiveSessionContext()
  const exercise = getCurrentExercise(session)
  const { name, illustration } = useExerciseDetails(exercise)
  const isInSuperset = findGroup(session.exercises, exercise.id).length > 1
  const position = t(isInSuperset ? 'stage.supersetPosition' : 'stage.position', {
    current: session.exercises.indexOf(exercise) + 1,
    total: session.exercises.length,
  })

  return (
    <section className="exercise-stage">
      <div className="exercise-stage__visual">
        {illustration.imageUrl ? (
          <Athlete src={illustration.imageUrl} align="bottom-right" />
        ) : (
          <span className="exercise-stage__equipment">
            <Icon name={illustration.icon} size="lg" />
          </span>
        )}
      </div>
      <button type="button" className="exercise-stage__position" onClick={openOutline}>
        {position}
      </button>
      <h1
        className={classNames(
          'exercise-stage__name',
          Boolean(illustration.imageUrl) && 'exercise-stage__name--beside-photo',
        )}
      >
        {name}
      </h1>
      <div className="exercise-stage__footer">
        <IconButton
          icon="more"
          size="sm"
          label={t('stage.options')}
          onClick={() => openSheet({ kind: 'options' })}
        />
        {badge}
      </div>
    </section>
  )
}
