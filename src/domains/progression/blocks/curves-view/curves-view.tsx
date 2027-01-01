import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useExerciseCurves } from '../../hooks/use-exercise-curves'
import { EmptyNote } from '../../molecules/empty-note'
import { CurveList } from '../../organisms/curve-list'

export const CurvesView = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('progression')
  const curves = useExerciseCurves()

  if (curves.length === 0) {
    return <EmptyNote icon="chart" text={t('curves.empty')} />
  }

  return (
    <CurveList
      curves={curves}
      onSelect={(exerciseId) => navigate(`${PROGRESSION_VIEW_PATHS.curves}/${exerciseId}`)}
    />
  )
}
