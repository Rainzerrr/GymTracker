import { parseSetCount } from '@domains/seances/utils/parse-set-count'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import { buildGroups } from '../superset-progression'
import type { LiveExercise, LiveSession } from '../../types/live-session'

export const toLiveExercise = (exercise: SessionExercise): LiveExercise => ({
  ...exercise,
  setCount: parseSetCount(exercise.targetLabel),
  sets: [],
  skippedSets: 0,
  note: '',
})

export const countHandledSets = (exercise: LiveExercise) =>
  exercise.sets.length + exercise.skippedSets

export const isExerciseComplete = (exercise: LiveExercise) =>
  countHandledSets(exercise) >= exercise.setCount

export const isSessionFinished = (session: LiveSession) =>
  session.exercises.every(isExerciseComplete)

export const findExercise = (session: LiveSession, exerciseId: string) =>
  session.exercises.find((exercise) => exercise.id === exerciseId)

// L'exercice courant existe toujours ; le repli couvre une donnée enregistrée incohérente.
export const getCurrentExercise = (session: LiveSession): LiveExercise =>
  findExercise(session, session.currentExerciseId) ?? session.exercises[0]

// Exercices regroupés par superset ; un exercice seul forme un groupe d'un élément.
export const groupExercises = (exercises: LiveExercise[]): LiveExercise[][] =>
  buildGroups(exercises.map((exercise) => exercise.linkedToNext)).map((group) =>
    group.map((index) => exercises[index]),
  )

export const findGroup = (exercises: LiveExercise[], exerciseId: string): LiveExercise[] =>
  groupExercises(exercises).find((group) => group.some((exercise) => exercise.id === exerciseId)) ??
  []

export const updateExercise = (
  session: LiveSession,
  exerciseId: string,
  patch: Partial<LiveExercise>,
): LiveSession => ({
  ...session,
  exercises: session.exercises.map((exercise) =>
    exercise.id === exerciseId ? { ...exercise, ...patch } : exercise,
  ),
})

// Ouverte par curiosité puis quittée, une séance sans aucune série ne bloque pas les autres.
export const hasProgress = ({ exercises }: LiveSession): boolean =>
  exercises.some(({ sets, skippedSets }) => sets.length > 0 || skippedSets > 0)
