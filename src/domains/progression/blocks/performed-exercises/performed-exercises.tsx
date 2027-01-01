import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import { PerformedExerciseCard } from '../../organisms/performed-exercise-card'
import { getCurvePath } from '../../data/progression-views'
import { getPerformedExercises } from '../../utils/get-performed-exercises'
import { PerformedExerciseSheets } from './performed-exercise-sheets'
import type { OpenSheet } from './performed-exercises.types'
import './performed-exercises.scss'

type PerformedExercisesProps = {
  entry: SessionLogEntry
}

export const PerformedExercises = ({ entry }: PerformedExercisesProps) => {
  const { t } = useTranslation('progression')
  const navigate = useNavigate()
  const [sheet, setSheet] = useState<OpenSheet | null>(null)
  const exercises = getPerformedExercises(entry.exercises)

  const openSet = (exerciseIndex: number, setIndex: number) =>
    setSheet({ kind: 'set', exerciseIndex, setIndex })

  if (exercises.length === 0) {
    return <p className="performed-exercises__empty">{t('sessionDetail.empty')}</p>
  }

  return (
    <div className="performed-exercises">
      {exercises.map((exercise) => (
        <PerformedExerciseCard
          key={exercise.index}
          exerciseId={exercise.exerciseId}
          name={exercise.name}
          sets={exercise.sets}
          note={exercise.note}
          onOpenCurve={() => navigate(getCurvePath(exercise.exerciseId))}
          onReplace={() => setSheet({ kind: 'picker', exerciseIndex: exercise.index })}
          onEditSet={(setIndex) => openSet(exercise.index, setIndex)}
          onAddSet={() => openSet(exercise.index, exercise.sets.length)}
        />
      ))}
      {sheet && (
        <PerformedExerciseSheets
          entry={entry}
          sheet={sheet}
          exercise={exercises.find(({ index }) => index === sheet.exerciseIndex)}
          onChange={setSheet}
        />
      )}
    </div>
  )
}
