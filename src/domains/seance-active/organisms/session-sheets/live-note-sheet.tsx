import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import type { LiveExercise } from '../../types/live-session'
import { updateExercise } from '../../utils/live-session/live-exercise'
import { NoteSheet } from '../note-sheet'

type LiveNoteSheetProps = { exercise: LiveExercise }

export const LiveNoteSheet = ({ exercise }: LiveNoteSheetProps) => {
  const { apply, closeSheet } = useLiveSessionContext()

  return (
    <NoteSheet
      exerciseName={getExerciseName(exercise.libraryExerciseId, exercise.name)}
      initialNote={exercise.note}
      onSave={(note) => {
        apply((current) => updateExercise(current, exercise.id, { note }))
        closeSheet()
      }}
      onClose={closeSheet}
    />
  )
}
