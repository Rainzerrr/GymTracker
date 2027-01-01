import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import { isBodyweightEquipment } from '@domains/seances/utils/is-bodyweight-equipment'
import { parseSetCount } from '@domains/seances/utils/parse-set-count'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import type { EditableExercise } from '../types/editable-exercise'
import type { ExerciseLogEntry } from '../types/exercise-log-entry'
import type { SetLogEntry } from '../types/set-log-entry'
import type { SetPrefill } from './set-prefill'

export type PreviousPerformance = { lastSets: SetLogEntry[]; prefill: SetPrefill }

const isBodyweightExercise = (libraryExerciseId: string) =>
  isBodyweightEquipment(getLibraryExercise(libraryExerciseId)?.equipment ?? '')

const fromLog = (exercise: ExerciseLogEntry): EditableExercise => ({
  ...exercise,
  isBodyweight: isBodyweightExercise(exercise.libraryExerciseId),
})

// Séance oubliée : on part de la dernière fois, il ne reste qu'à corriger les écarts.
const prefillSets = (exercise: SessionExercise, { lastSets, prefill }: PreviousPerformance) => {
  const fallback: SetLogEntry = lastSets[lastSets.length - 1] ?? { ...prefill, rir: null }

  return Array.from(
    { length: parseSetCount(exercise.targetLabel) },
    (_unused, index) => lastSets[index] ?? fallback,
  )
}

const fromProgram = (
  exercise: SessionExercise,
  previous: PreviousPerformance,
): EditableExercise => ({
  libraryExerciseId: exercise.libraryExerciseId,
  name: exercise.name,
  thumbnailUrl: exercise.thumbnailUrl,
  muscleGroup: getLibraryExercise(exercise.libraryExerciseId)?.muscleGroup,
  isBodyweight: isBodyweightExercise(exercise.libraryExerciseId),
  sets: prefillSets(exercise, previous),
})

// Une séance déjà enregistrée s'édite telle qu'elle a été faite (séries en plus, exercices
// remplacés, RIR) ; le programme ne sert de trame que pour une séance oubliée.
export const buildEditableExercises = (
  programExercises: SessionExercise[],
  loggedExercises: ExerciseLogEntry[] | undefined,
  previousFor: (exercise: SessionExercise) => PreviousPerformance,
): EditableExercise[] =>
  loggedExercises
    ? loggedExercises.map(fromLog)
    : programExercises.map((exercise) => fromProgram(exercise, previousFor(exercise)))
