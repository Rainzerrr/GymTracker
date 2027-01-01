import type { LiveSession } from '../../types/live-session'

const MS_PER_MINUTE = 60_000
// Au-delà de cette inactivité, on a oublié de terminer : la séance s'arrête à la dernière série.
const MAX_IDLE_MS = 20 * MS_PER_MINUTE

export const resolveEndedAt = ({ lastActivityAt }: LiveSession, now: number): number =>
  now - lastActivityAt > MAX_IDLE_MS ? lastActivityAt : now

export const computeDurationMinutes = (session: LiveSession, now: number): number =>
  Math.max(1, Math.round((resolveEndedAt(session, now) - session.startedAt) / MS_PER_MINUTE))
