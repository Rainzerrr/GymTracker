import { useTranslation } from 'react-i18next'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import { ExercisePickerSheet } from '@domains/seances/organisms/exercise-picker-sheet'
import { useSessionEntryEditor } from '../../hooks/use-session-entry-editor'
import { SetSheet } from '@domains/seance-active/organisms/set-sheet'
import type { PerformedExercise } from '../../types/performed-exercise'
import { getSetFormat } from '../../utils/get-set-format'
import type { OpenSheet } from './performed-exercises.types'

type PerformedExerciseSheetsProps = {
  entry: SessionLogEntry
  sheet: OpenSheet
  exercise: PerformedExercise | undefined
  onChange: (sheet: OpenSheet | null) => void
}

export const PerformedExerciseSheets = ({
  entry,
  sheet,
  exercise,
  onChange,
}: PerformedExerciseSheetsProps) => {
  const { t } = useTranslation('progression')
  const { updateSets, replaceExercise } = useSessionEntryEditor(entry)
  const close = () => onChange(null)

  if (!exercise) {
    return null
  }

  const { index, exerciseId, name, sets } = exercise

  if (sheet.kind === 'picker') {
    return (
      <ExercisePickerSheet
        title={t('sessionDetail.replace', { name })}
        onSelect={(replacement) => {
          replaceExercise(index, replacement)
          close()
        }}
        onClose={close}
      />
    )
  }

  const { setIndex } = sheet
  // Une série ajoutée reprend la précédente. Elle n'existe qu'une fois validée.
  const isNew = setIndex >= sets.length
  const set = isNew ? sets[sets.length - 1] : sets[setIndex]

  const save = (corrected: SetLogEntry) => {
    updateSets(index, sets.toSpliced(setIndex, 1, corrected))
    close()
  }

  const remove = () => {
    updateSets(index, sets.toSpliced(setIndex, 1))
    close()
  }

  return (
    <SetSheet
      number={setIndex + 1}
      exerciseName={name}
      initialSet={set}
      {...getSetFormat(exerciseId, set)}
      onSave={save}
      onDelete={isNew ? undefined : remove}
      onClose={close}
    />
  )
}
