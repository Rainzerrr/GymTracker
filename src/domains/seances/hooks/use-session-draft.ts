import { useState } from 'react'
import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import type { SessionExercise } from '../types/session-exercise'
import type { SessionDraft } from '../types/workout-session'
import { readSessionDraft, writeSessionDraft } from '../utils/session-draft-storage'
import { withExercises } from '../utils/with-exercises'
import { useSessions } from './use-sessions'

export const NEW_SESSION_ID = 'nouvelle'

const EMPTY_DRAFT: SessionDraft = { name: '', focusLabel: '', imageUrl: '', exercises: [] }

const isSameDraft = (a: SessionDraft, b: SessionDraft) =>
  a.name === b.name && JSON.stringify(a.exercises) === JSON.stringify(b.exercises)

// Séance en cours de modification : rien n'est enregistré tant que `save` n'est pas appelé.
export const useSessionDraft = (sessionId: string) => {
  const { sessions, getSession, createSession, updateSession } = useSessions()
  const { linkEntries } = useSessionLog()
  const isNew = sessionId === NEW_SESSION_ID
  const savedSession = isNew ? undefined : getSession(sessionId)
  const otherSessions = sessions.filter((session) => session.id !== sessionId)

  const [savedDraft] = useState<SessionDraft>(() => {
    if (!savedSession) {
      return EMPTY_DRAFT
    }

    const { name, focusLabel, imageUrl, exercises } = savedSession

    return { name, focusLabel, imageUrl, exercises }
  })
  const [draft, setDraft] = useState<SessionDraft>(() => readSessionDraft(sessionId) ?? savedDraft)

  const isDirty = !isSameDraft(draft, savedDraft)

  const updateDraft = (next: SessionDraft) => {
    setDraft(next)
    writeSessionDraft(sessionId, isSameDraft(next, savedDraft) ? null : next)
  }

  const save = () => {
    const name = draft.name.trim()
    const named = withExercises({ ...draft, name }, draft.exercises, otherSessions)

    if (isNew) {
      createSession(named)
    } else {
      linkEntries({ id: sessionId, name: savedDraft.name })
      updateSession(sessionId, named)
    }

    writeSessionDraft(sessionId, null)
  }

  return {
    draft,
    isNew,
    isDirty,
    exists: isNew || savedSession !== undefined,
    setName: (name: string) => updateDraft({ ...draft, name }),
    setExercises: (exercises: SessionExercise[]) =>
      updateDraft(withExercises(draft, exercises, otherSessions)),
    restoreDraft: updateDraft,
    discard: () => writeSessionDraft(sessionId, null),
    save,
  }
}
