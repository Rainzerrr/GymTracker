import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import { useSessionEntryEditor } from '../../hooks/use-session-entry-editor'
import { PerformedExerciseCard } from '../../organisms/performed-exercise-card'
import type { PerformedExercise } from '../../types/performed-exercise'
import { getPerformedExercises } from '../../utils/get-performed-exercises'
import { PerformedExerciseSheets } from './performed-exercise-sheets'
import type { OpenSheet } from './performed-exercises.types'
import './performed-exercises.scss'

type PerformedExercisesProps = {
  entry: SessionLogEntry
}

export const PerformedExercises = ({ entry }: PerformedExercisesProps) => {
  const { t } = useTranslation('progression')
  const { canEditSets, updateSets } = useSessionEntryEditor(entry)
  const [sheet, setSheet] = useState<OpenSheet | null>(null)
  const exercises = getPerformedExercises(entry.exercises)

  // La série ajoutée reprend la précédente, prête à être corrigée.
  const addSet = ({ index, sets }: PerformedExercise) => {
    updateSets(index, [...sets, sets[sets.length - 1]])
    setSheet({ kind: 'set', exerciseIndex: index, setIndex: sets.length })
  }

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
          onReplace={() => setSheet({ kind: 'picker', exerciseIndex: exercise.index })}
          onEditSet={
            canEditSets
              ? (setIndex) => setSheet({ kind: 'set', exerciseIndex: exercise.index, setIndex })
              : undefined
          }
          onAddSet={canEditSets ? () => addSet(exercise) : undefined}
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
