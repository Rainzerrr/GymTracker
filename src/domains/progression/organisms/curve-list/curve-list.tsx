import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { TrendLine } from '@shared/atoms/trend-line'
import { ListRow } from '@shared/molecules/list-row'
import type { ExerciseCurve } from '../../types/exercise-curve'
import { formatMeasure } from '../../utils/format-measure'
import './curve-list.scss'

// Au-delà, le trait se tasse : les dernières séances suffisent à voir la tendance.
const TREND_POINTS = 12
const MIN_SPAN = 2

const getLastValues = (points: ExerciseCurve['points']): number[] =>
  points.slice(-TREND_POINTS).map(({ value }) => value)

type CurveListProps = {
  curves: ExerciseCurve[]
  onSelect: (exerciseId: string) => void
}

export const CurveList = ({ curves, onSelect }: CurveListProps) => {
  const { t } = useTranslation('progression')

  return (
    <ul className="curve-list">
      {curves.map(({ exerciseId, name, unit, points, sessions }) => (
        <li key={exerciseId}>
          <ListRow
            title={name}
            subtitle={t('curves.rowMeta', { count: sessions.length })}
            leading={<ExerciseThumbnail exerciseId={exerciseId} />}
            trailing={
              <span className="curve-list__trend">
                {points.length > 1 && (
                  <TrendLine size="sm" values={getLastValues(points)} minSpan={MIN_SPAN} />
                )}
                <span className="curve-list__value">
                  {formatMeasure(points[points.length - 1].value, unit)}
                </span>
              </span>
            }
            onClick={() => onSelect(exerciseId)}
          />
        </li>
      ))}
    </ul>
  )
}
