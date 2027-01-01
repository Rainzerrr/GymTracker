import type { LiveRest } from '../../types/live-session'

export const getRemainingSeconds = ({ endsAt, totalSeconds }: LiveRest, now: number): number =>
  Math.min(totalSeconds, Math.max(0, Math.ceil((endsAt - now) / 1000)))

// Raccourci au-delà du temps restant, le repos est simplement terminé.
export const adjustRest = (rest: LiveRest, seconds: number, now: number): LiveRest | null => {
  const endsAt = rest.endsAt + seconds * 1000

  return endsAt <= now
    ? null
    : { endsAt, totalSeconds: Math.max(1, rest.totalSeconds + seconds) }
}
