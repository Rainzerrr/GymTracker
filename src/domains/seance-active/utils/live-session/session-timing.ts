import type { LiveSession } from '../../types/live-session'
import { hasProgress } from './live-exercise'

const MS_PER_MINUTE = 60_000
// Au-delà de cette inactivité, on a oublié de terminer : la séance s'arrête à la dernière série.
const MAX_IDLE_MS = 20 * MS_PER_MINUTE
// Le temps d'aller à la salle ou de s'échauffer. Au-delà, la séance a été ouverte sans être commencée.
const MAX_WARM_UP_MS = 30 * MS_PER_MINUTE

const isIdle = ({ lastActivityAt }: LiveSession, now: number): boolean =>
  now - lastActivityAt > MAX_IDLE_MS

// Durée arrêtée à la dernière série, donc plus courte que le chrono.
export const isCountedToLastSet = (session: LiveSession, now: number): boolean =>
  hasProgress(session) && isIdle(session, now)

export const resolveEndedAt = (session: LiveSession, now: number): number =>
  isIdle(session, now) ? session.lastActivityAt : now

// Ouverte le midi par curiosité, commencée le soir : le chrono part du soir.
export const restartIfUntouched = (session: LiveSession, now: number): LiveSession =>
  !hasProgress(session) && now - session.startedAt > MAX_WARM_UP_MS
    ? { ...session, startedAt: now, lastActivityAt: now }
    : session

// Arrondie vers le bas, comme le chrono.
export const computeDurationMinutes = (session: LiveSession, now: number): number =>
  Math.max(1, Math.floor((resolveEndedAt(session, now) - session.startedAt) / MS_PER_MINUTE))
