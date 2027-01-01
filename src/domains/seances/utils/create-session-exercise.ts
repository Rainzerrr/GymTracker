import type { ExerciseConfig } from '../types/exercise-config'
import type { LibraryExercise } from '../types/library-exercise'
import type { SessionExercise } from '../types/session-exercise'
import { toRestLabel, toTargetLabel } from './exercise-config'

const createId = () => `exercise-${Date.now()}-${Math.round(Math.random() * 10000)}`

export const createSessionExercise = (
  { id, name, thumbnailUrl }: LibraryExercise,
  config: ExerciseConfig,
): SessionExercise => ({
  id: createId(),
  libraryExerciseId: id,
  name,
  thumbnailUrl,
  targetLabel: toTargetLabel(config),
  restLabel: toRestLabel(config.restSeconds),
  linkedToNext: false,
})
