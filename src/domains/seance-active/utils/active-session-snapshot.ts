import type { ActiveSessionSnapshot, SessionStep } from '../types/active-session-snapshot'

const isNumberArray = (value: unknown): value is number[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'number')

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string')

const isStep = (value: unknown): value is SessionStep => {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const candidate = value as Partial<SessionStep>

  return (
    typeof candidate.currentExerciseIndex === 'number' &&
    typeof candidate.reps === 'number' &&
    typeof candidate.weight === 'number' &&
    isNumberArray(candidate.progress) &&
    Array.isArray(candidate.setLogsByExercise) &&
    candidate.setLogsByExercise.every(Array.isArray)
  )
}

export const isStoredSnapshot = (value: unknown): value is ActiveSessionSnapshot | null => {
  if (value === null) {
    return true
  }

  if (!isStep(value)) {
    return false
  }

  const candidate = value as Partial<ActiveSessionSnapshot>

  return (
    typeof candidate.sessionId === 'string' &&
    typeof candidate.startedAt === 'number' &&
    isStringArray(candidate.notesByExercise) &&
    (candidate.previous === null || isStep(candidate.previous))
  )
}
