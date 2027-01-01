import { useTranslation } from 'react-i18next'
import { formatRestSeconds } from '@domains/seances/utils/format-exercise-target'
import { Icon } from '@shared/atoms/icon'
import { primeRestAlert } from '@shared/utils/alerts/rest-alert'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseDetails } from '../../hooks/use-exercise-details'
import { getCurrentExercise } from '../../utils/live-session/live-exercise'
import { RestPill } from '../rest-pill'
import { RankUpHint } from '../rank-up-hint'
import './exercise-badge.scss'

type ExerciseBadgeProps = { canStartRest: boolean }

// Dernière performance, et départ du repos à la main quand il n'est pas automatique.
export const ExerciseBadge = ({ canStartRest }: ExerciseBadgeProps) => {
  const { t } = useTranslation('seanceActive')
  const { session, apply } = useLiveSessionContext()
  const { lastTimeLabel, restSeconds } = useExerciseDetails(getCurrentExercise(session))

  const startRest = () => {
    primeRestAlert()
    apply((current) => ({
      ...current,
      rest: { endsAt: Date.now() + restSeconds * 1000, totalSeconds: restSeconds },
    }))
  }

  if (session.rest) {
    return <RestPill />
  }

  return (
    <div className="exercise-badge">
      <span className="exercise-badge__last-time">{lastTimeLabel}</span>
      <RankUpHint />
      {canStartRest && (
        <button
          type="button"
          className="exercise-badge__rest"
          aria-label={t('rest.start', { duration: formatRestSeconds(restSeconds) })}
          onClick={startRest}
        >
          <Icon name="timer" size="sm" />
          {formatRestSeconds(restSeconds)}
        </button>
      )}
    </div>
  )
}
