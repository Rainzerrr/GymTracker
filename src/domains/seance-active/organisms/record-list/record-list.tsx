import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { formatRecord } from '../../utils/format-record'
import type { SessionRecord } from '../../utils/session-records'
import './record-list.scss'

type RecordListProps = { records: SessionRecord[] }

export const RecordList = ({ records }: RecordListProps) => {
  const { t } = useTranslation('seanceActive')

  return (
    <section className="record-list">
      <h2 className="record-list__title">{t('recap.records')}</h2>
      <ul className="record-list__items">
        {records.map((record) => {
          const { value, label } = formatRecord(t, record)

          return (
            <li key={record.libraryExerciseId} className="record-list__item">
              <ExerciseThumbnail exerciseId={record.libraryExerciseId} size="sm" />
              <span className="record-list__name">
                {getExerciseName(record.libraryExerciseId, record.name)}
              </span>
              <span className="record-list__result">
                <span className="record-list__value">{value}</span>
                <span className="record-list__label">{label}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
