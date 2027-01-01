import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import type { SetPosition } from '../../types/live-session'
import { deriveExerciseDetails } from '../../utils/derive-active-exercises'
import { findExercise } from '../../utils/live-session/live-exercise'
import { correctSet, deleteSet } from '../../utils/live-session/set-actions'
import { SetSheet } from '../set-sheet'

type LiveSetSheetProps = { position: SetPosition }

export const LiveSetSheet = ({ position }: LiveSetSheetProps) => {
  const { session, apply, closeSheet } = useLiveSessionContext()
  const exercise = findExercise(session, position.exerciseId)
  const set = exercise?.sets[position.setIndex]

  if (!exercise || !set) {
    return null
  }

  const { isBodyweight, weightIncrement } = deriveExerciseDetails(exercise)

  return (
    <SetSheet
      number={position.setIndex + 1}
      exerciseName={getExerciseName(exercise.libraryExerciseId, exercise.name)}
      initialSet={set}
      isBodyweight={isBodyweight}
      weightIncrement={weightIncrement}
      onSave={(corrected) => {
        apply((current) => correctSet(current, position, corrected))
        closeSheet()
      }}
      onDelete={() => {
        apply((current) => ({ ...deleteSet(current, position), rest: null }))
        closeSheet()
      }}
      onClose={closeSheet}
    />
  )
}
