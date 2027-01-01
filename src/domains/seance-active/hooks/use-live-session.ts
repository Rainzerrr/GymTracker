import { useState } from 'react'
import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import type { WorkoutSession } from '@domains/seances/types/workout-session'
import { primeRestAlert } from '@shared/utils/alerts/rest-alert'
import type { LiveSession, SetDraft } from '../types/live-session'
import { deriveExerciseDetails } from '../utils/derive-active-exercises'
import { createLiveSession } from '../utils/live-session/create-live-session'
import { getCurrentExercise } from '../utils/live-session/live-exercise'
import { isRestDue } from '../utils/live-session/next-exercise'
import { validateSet } from '../utils/live-session/set-actions'
import { buildDraft, needsNewDraft } from '../utils/live-session/set-draft'
import { useExerciseHistory } from './use-exercise-history'
import { useLiveSessionStorage } from './use-live-session-storage'

// Un double appui ne doit pas enregistrer deux séries.
const DOUBLE_TAP_MS = 700

/**
 * Séance en cours. Une séance neuve n'est enregistrée qu'à la première action, pour ne pas laisser
 * de séance fantôme après un simple coup d'œil.
 */
export const useLiveSession = (sessionId: string | undefined) => {
  const { getSession } = useSessions()
  const { settings } = useAppSettings()
  const { prefillFor } = useExerciseHistory()
  const { liveSession, saveLiveSession, clearLiveSession } = useLiveSessionStorage()

  const withDraft = (session: LiveSession): LiveSession => {
    const exercise = getCurrentExercise(session)

    const { isBodyweight } = deriveExerciseDetails(exercise)
    const draft = buildDraft(exercise, prefillFor(exercise))

    return { ...session, draft: isBodyweight ? { ...draft, weight: 0 } : draft }
  }
  const start = (program: WorkoutSession | undefined) =>
    program && program.exercises.length > 0
      ? withDraft(createLiveSession(program, Date.now()))
      : null

  const program = sessionId ? getSession(sessionId) : undefined
  const [freshSession] = useState(() => start(program))
  const isOwnSession = (session: LiveSession | null) => session?.sessionId === sessionId
  const session = isOwnSession(liveSession) ? liveSession : freshSession

  const apply = (change: (current: LiveSession) => LiveSession) => {
    if (!session) {
      return
    }

    saveLiveSession((stored) => {
      const before = stored && isOwnSession(stored) ? stored : session
      const after = change(before)

      return needsNewDraft(before, after) ? withDraft(after) : after
    })
  }

  // Renvoie la séance après la série, pour savoir si elle est terminée.
  const validate = (): LiveSession | null => {
    const now = Date.now()

    if (!session || now - session.lastActivityAt < DOUBLE_TAP_MS) {
      return null
    }

    const { restSeconds } = deriveExerciseDetails(getCurrentExercise(session))
    const next = validateSet(session, session.draft, now)
    const isRestStarted = settings.autoStartRest && isRestDue(session, next)
    const rest = { endsAt: now + restSeconds * 1000, totalSeconds: restSeconds }

    primeRestAlert()
    apply(() => ({ ...next, rest: isRestStarted ? rest : null }))

    return next
  }

  return {
    program,
    session,
    // Une autre séance est déjà commencée : elle serait écrasée à la première série.
    otherSession: liveSession && !isOwnSession(liveSession) ? liveSession : null,
    apply,
    validate,
    updateDraft: (patch: Partial<SetDraft>) =>
      apply((current) => ({ ...current, draft: { ...current.draft, ...patch } })),
    clear: clearLiveSession,
  }
}
