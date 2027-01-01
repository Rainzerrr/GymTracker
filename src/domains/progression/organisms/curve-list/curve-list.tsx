import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import type { ExerciseCurve } from '../../types/exercise-curve'
import { formatMeasure } from '../../utils/format-measure'
import './curve-list.scss'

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
              <span className="curve-list__value">
                {formatMeasure(points[points.length - 1].value, unit)}
              </span>
            }
            onClick={() => onSelect(exerciseId)}
          />
        </li>
      ))}
    </ul>
  )
}
