import { Navigate, useParams } from 'react-router-dom'
import { Panel } from '@shared/atoms/panel'
import { useGoBack } from '@shared/hooks/use-go-back'
import { BackHeader } from '@shared/molecules/back-header'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useExerciseCurves } from '../../hooks/use-exercise-curves'
import { RankBadge } from '../../blocks/rank-badge'
import { ExerciseCurveCard } from '../../organisms/exercise-curve-card'
import { ExerciseHero } from '../../organisms/exercise-hero'
import { ExerciseSessions } from '../../organisms/exercise-sessions'
import './exercise-curve-page.scss'

export const ExerciseCurvePage = () => {
  const { exerciseId } = useParams<{ exerciseId: string }>()
  const goBack = useGoBack(PROGRESSION_VIEW_PATHS.curves)
  const curve = useExerciseCurves().find((candidate) => candidate.exerciseId === exerciseId)

  if (!curve) {
    return <Navigate to={PROGRESSION_VIEW_PATHS.curves} replace />
  }

  return (
    <main className="exercise-curve-page">
      <BackHeader onBack={goBack} />
      <ExerciseHero exerciseId={curve.exerciseId} name={curve.name}>
        <RankBadge exerciseId={curve.exerciseId} />
      </ExerciseHero>
      <Panel>
        <ExerciseCurveCard series={curve} />
        <ExerciseSessions sessions={curve.sessions} />
      </Panel>
    </main>
  )
}
