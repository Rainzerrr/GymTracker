import { useTranslation } from 'react-i18next'
import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import { ExercisePickerSheet } from '@domains/seances/organisms/exercise-picker-sheet'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { getWeightIncrement } from '@domains/seances/utils/get-weight-increment'
import type { useEditableExercises } from '../../hooks/use-editable-exercises'
import { NoteSheet } from '../note-sheet'
import { SetSheet } from '../set-sheet'
import { LogOptionsSheet } from './log-options-sheet'

export type LogSheet =
  | { kind: 'add' }
  | { kind: 'options'; exerciseIndex: number }
  | { kind: 'replace'; exerciseIndex: number }
  | { kind: 'note'; exerciseIndex: number }
  | { kind: 'set'; exerciseIndex: number; setIndex: number }

type LogSheetsProps = {
  sheet: LogSheet | null
  editor: ReturnType<typeof useEditableExercises>
  onOpen: (sheet: LogSheet) => void
  onClose: () => void
}

export const LogSheets = ({ sheet, editor, onOpen, onClose }: LogSheetsProps) => {
  const { t } = useTranslation('seanceActive')
  const thenClose =
    <Args extends unknown[]>(action: (...args: Args) => void) =>
    (...args: Args) => {
      action(...args)
      onClose()
    }

  if (sheet === null) {
    return null
  }

  if (sheet.kind === 'add') {
    return (
      <ExercisePickerSheet
        title={t('search.addTitle')}
        onSelect={thenClose(editor.addExercise)}
        onClose={onClose}
      />
    )
  }

  const { exerciseIndex } = sheet
  const exercise = editor.exercises[exerciseIndex]
  const name = getExerciseName(exercise.libraryExerciseId, exercise.name)

  if (sheet.kind === 'options') {
    return (
      <LogOptionsSheet
        title={name}
        onReplace={() => onOpen({ kind: 'replace', exerciseIndex })}
        onNote={() => onOpen({ kind: 'note', exerciseIndex })}
        onRemove={thenClose(() => editor.removeExercise(exerciseIndex))}
        onClose={onClose}
      />
    )
  }

  if (sheet.kind === 'replace') {
    return (
      <ExercisePickerSheet
        title={t('search.replaceTitle', { name })}
        initialMuscleGroup={exercise.muscleGroup}
        actionIcon="swap"
        onSelect={thenClose((choice) => editor.replaceExercise(exerciseIndex, choice))}
        onClose={onClose}
      />
    )
  }

  if (sheet.kind === 'note') {
    return (
      <NoteSheet
        exerciseName={name}
        initialNote={exercise.note ?? ''}
        onSave={thenClose((note) => editor.setNote(exerciseIndex, note))}
        onClose={onClose}
      />
    )
  }

  const { setIndex } = sheet
  const equipment = getLibraryExercise(exercise.libraryExerciseId)?.equipment ?? ''

  return (
    <SetSheet
      number={setIndex + 1}
      exerciseName={name}
      initialSet={exercise.sets[setIndex]}
      isBodyweight={exercise.isBodyweight}
      weightIncrement={getWeightIncrement(equipment, exercise.muscleGroup)}
      onSave={thenClose((set) => editor.correctSet(exerciseIndex, setIndex, set))}
      onDelete={thenClose(() => editor.removeSet(exerciseIndex, setIndex))}
      onClose={onClose}
    />
  )
}
