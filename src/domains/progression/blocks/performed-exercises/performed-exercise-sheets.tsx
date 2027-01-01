import { useTranslation } from 'react-i18next'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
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
          replaceExercise(entry.id, exerciseId, replacement)
          close()
        }}
        onClose={close}
      />
    )
  }

  const { setIndex } = sheet
  const set = sets[setIndex]

  return (
    set && (
      <SetSheet
        number={setIndex + 1}
        exerciseName={name}
        initialSet={set}
        {...getSetFormat(exerciseId, set)}
        onSave={(corrected) => {
          updateSets(index, sets.with(setIndex, corrected))
          close()
        }}
        onDelete={() => {
          updateSets(index, sets.toSpliced(setIndex, 1))
          close()
        }}
        onClose={close}
      />
    )
  )
}
