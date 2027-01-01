import { useExerciseSwap } from '../../hooks/use-exercise-swap'
import type { LiveExercise } from '../../types/live-session'
import { ReplaceSheet } from '../replace-sheet'

type LiveReplaceSheetProps = { exercise: LiveExercise }

export const LiveReplaceSheet = ({ exercise }: LiveReplaceSheetProps) => (
  <ReplaceSheet exercise={exercise} onSelect={useExerciseSwap(exercise)} />
)
