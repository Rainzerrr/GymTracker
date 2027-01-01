import { useNow } from '@shared/hooks/use-now'
import type { LiveRest, LiveSession } from '../types/live-session'
import { adjustRest, getRemainingSeconds } from '../utils/live-session/rest'

const TICK_MS = 250

type ApplyChange = (change: (current: LiveSession) => LiveSession) => void

// Le décompte affiché. La fin du repos est gérée pour toute l'app par `useRestAlert`.
export const useSessionRest = (rest: LiveRest | null, apply: ApplyChange) => {
  const setRest = (next: LiveRest | null) => apply((current) => ({ ...current, rest: next }))

  const now = useNow({
    isTicking: rest !== null,
    intervalMs: TICK_MS,
  })

  return {
    remainingSeconds: rest ? getRemainingSeconds(rest, now) : 0,
    totalSeconds: rest?.totalSeconds ?? 0,
    adjustRest: (seconds: number) => setRest(rest && adjustRest(rest, seconds, Date.now())),
    skipRest: () => setRest(null),
    minimizeRest: () => setRest(rest && { ...rest, isMinimized: true }),
    expandRest: () => setRest(rest && { ...rest, isMinimized: false }),
  }
}
