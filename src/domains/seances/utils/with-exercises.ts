import type { SessionExercise } from '../types/session-exercise'
import { SESSION_FOCUS_LABELS } from '../types/session-focus'
import type { SessionDraft, WorkoutSession } from '../types/workout-session'
import { detectSessionFocus } from './detect-session-focus'

const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']

const isGeneratedName = (name: string) =>
  Object.values(SESSION_FOCUS_LABELS).some(
    (label) => name.startsWith(`${label} `) && LETTERS.includes(name.slice(label.length + 1)),
  )

const generateName = (focusLabel: string, otherSessions: WorkoutSession[]) => {
  const names = LETTERS.map((letter) => `${focusLabel} ${letter}`)
  const isFree = (name: string) => otherSessions.every((session) => session.name !== name)

  return names.find(isFree) ?? focusLabel
}

// Le type suit toujours les exercices. Le nom aussi, tant que personne ne l'a choisi à la main.
export const withExercises = (
  draft: SessionDraft,
  exercises: SessionExercise[],
  otherSessions: WorkoutSession[],
): SessionDraft => {
  const focus = detectSessionFocus(exercises)

  if (!focus) {
    return { ...draft, exercises }
  }

  const focusLabel = SESSION_FOCUS_LABELS[focus]
  const needsName =
    draft.name.trim() === '' || (isGeneratedName(draft.name) && focusLabel !== draft.focusLabel)
  const name = needsName ? generateName(focusLabel, otherSessions) : draft.name

  return { ...draft, name, focusLabel, exercises }
}
