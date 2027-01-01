import { useTranslation } from 'react-i18next'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { Panel } from '@shared/atoms/panel'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { ActionTile } from '../../molecules/action-tile'
import type { LiveExercise } from '../../types/live-session'
import { removeExercise } from '../../utils/live-session/exercise-actions'
import { isExerciseComplete } from '../../utils/live-session/live-exercise'
import { toggleSuperset } from '../../utils/live-session/order-actions'
import './exercise-actions.scss'

type ExerciseActionsProps = { exercise: LiveExercise }

export const ExerciseActions = ({ exercise }: ExerciseActionsProps) => {
  const { t } = useTranslation('seanceActive')
  const { session, apply, openSheet } = useLiveSessionContext()
  const { id, linkedToNext, sets } = exercise
  const isLast = session.exercises[session.exercises.length - 1].id === id
  // Retirer un exercice entamé effacerait ses séries : on les supprime d'abord une par une.
  const canRemove = session.exercises.length > 1 && sets.length === 0

  return (
    <Panel variant="solid">
      <h2 className="exercise-actions__name">
        {getExerciseName(exercise.libraryExerciseId, exercise.name)}
      </h2>
      <div className="exercise-actions__tiles">
        <ActionTile
          icon="swap"
          label={t('actions.replace')}
          variant="accent"
          disabled={isExerciseComplete(exercise)}
          onClick={() => openSheet({ kind: 'replace', exerciseId: id })}
        />
        <ActionTile
          icon="link"
          label={t(linkedToNext ? 'actions.unlink' : 'actions.superset')}
          disabled={isLast}
          onClick={() => apply((current) => toggleSuperset(current, id))}
        />
        <ActionTile
          icon="pencil"
          label={t('actions.note')}
          onClick={() => openSheet({ kind: 'note', exerciseId: id })}
        />
        <ActionTile
          icon="close"
          label={t('actions.remove')}
          variant="danger"
          disabled={!canRemove}
          onClick={() => apply((current) => removeExercise(current, id))}
        />
      </div>
    </Panel>
  )
}
