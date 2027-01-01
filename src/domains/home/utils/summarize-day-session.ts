import type { SessionAction } from '../types/session-action'
import type { HomeDay } from '../types/home-day'
import { getSessionAction } from './get-session-action'

export type DaySession = {
  title: string
  imageUrl: string
  exerciseCount: number
  setCount: number
  durationMinutes: number
  action: SessionAction
}

type PlannedEffort = { setCount: number; durationMinutes: number }

// Une séance faite montre ce qui a été réalisé, même si rien n'était prévu ce jour-là ; une séance prévue, ce qui est attendu.
export const summarizeDaySession = (
  day: HomeDay,
  hasResumableSession: boolean,
  planned: PlannedEffort | undefined,
): DaySession | undefined => {
  const { entry, session } = day

  const action = getSessionAction(day, hasResumableSession)

  if (entry) {
    return {
      title: entry.sessionName,
      imageUrl: entry.imageUrl,
      exerciseCount: entry.exercises.length,
      setCount: entry.exercises.flatMap(({ sets }) => sets).filter(({ reps }) => reps > 0).length,
      durationMinutes: entry.durationMinutes,
      action,
    }
  }

  if (!session) {
    return undefined
  }

  return {
    title: session.name,
    imageUrl: session.imageUrl,
    exerciseCount: session.exercises.length,
    setCount: planned?.setCount ?? 0,
    durationMinutes: planned?.durationMinutes ?? 0,
    action,
  }
}
