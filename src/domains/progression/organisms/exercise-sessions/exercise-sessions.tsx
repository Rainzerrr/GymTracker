import { useTranslation } from 'react-i18next'
import { formatShortDateLabel } from '@shared/utils/date/format-date-label'
import type { ExerciseCurve } from '../../types/exercise-curve'
import { formatSetSummary } from '../../utils/format-set-summary'
import './exercise-sessions.scss'

type ExerciseSessionsProps = {
  sessions: ExerciseCurve['sessions']
}

// Le détail de chaque séance, derrière la courbe.
export const ExerciseSessions = ({ sessions }: ExerciseSessionsProps) => {
  const { t } = useTranslation('progression')

  return (
    <ul className="exercise-sessions" aria-label={t('curves.sessionsLabel')}>
      {sessions.map(({ completedAt, sets }) => (
        <li key={completedAt} className="exercise-sessions__row">
          <span className="exercise-sessions__date">{formatShortDateLabel(completedAt)}</span>
          <span className="exercise-sessions__sets">{formatSetSummary(sets)}</span>
        </li>
      ))}
    </ul>
  )
}
