import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import { isBodyweightEquipment } from '@domains/seances/utils/is-bodyweight-equipment'
import { parseSetCount } from '@domains/seances/utils/parse-set-count'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import type { EditableExercise } from '../types/editable-exercise'
import type { ExerciseLogEntry } from '../types/exercise-log-entry'
import type { SetLogEntry } from '../types/set-log-entry'

const EMPTY_SET: SetLogEntry = { weight: 0, reps: 0, rir: null }

const isBodyweightExercise = (libraryExerciseId: string) =>
  isBodyweightEquipment(getLibraryExercise(libraryExerciseId)?.equipment ?? '')

const fromLog = (exercise: ExerciseLogEntry): EditableExercise => ({
  ...exercise,
  isBodyweight: isBodyweightExercise(exercise.libraryExerciseId),
})

const fromProgram = (exercise: SessionExercise): EditableExercise => ({
  libraryExerciseId: exercise.libraryExerciseId,
  name: exercise.name,
  thumbnailUrl: exercise.thumbnailUrl,
  muscleGroup: getLibraryExercise(exercise.libraryExerciseId)?.muscleGroup,
  isBodyweight: isBodyweightExercise(exercise.libraryExerciseId),
  sets: Array.from({ length: parseSetCount(exercise.targetLabel) }, () => EMPTY_SET),
})

// Une séance déjà enregistrée s'édite telle qu'elle a été faite (séries en plus, exercices
// remplacés, RIR) ; le programme ne sert de trame que pour une séance oubliée.
export const buildEditableExercises = (
  programExercises: SessionExercise[],
  loggedExercises: ExerciseLogEntry[] | undefined,
): EditableExercise[] =>
  loggedExercises ? loggedExercises.map(fromLog) : programExercises.map(fromProgram)
