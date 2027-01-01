import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'
import { useNow } from '@shared/hooks/use-now'
import { playRestAlert } from '@shared/utils/alerts/rest-alert'
import type { LiveRest, LiveSession } from '../types/live-session'
import { adjustRest, getRemainingSeconds } from '../utils/live-session/rest'

const TICK_MS = 250
// Au retour sur l'app longtemps après la fin du repos, sonner n'aurait plus de sens.
const LATE_ALERT_MS = 5000

type ApplyChange = (change: (current: LiveSession) => LiveSession) => void

export const useSessionRest = (rest: LiveRest | null, apply: ApplyChange) => {
  const { settings } = useAppSettings()
  const setRest = (next: LiveRest | null) => apply((current) => ({ ...current, rest: next }))

  const handleRestEnd = () => {
    const isOnTime = rest !== null && Date.now() - rest.endsAt < LATE_ALERT_MS

    if (settings.restAlert && isOnTime) {
      playRestAlert()
    }

    setRest(null)
  }

  const now = useNow({
    isTicking: rest !== null,
    intervalMs: TICK_MS,
    until: rest?.endsAt,
    onReachUntil: handleRestEnd,
  })

  return {
    remainingSeconds: rest ? getRemainingSeconds(rest, now) : 0,
    totalSeconds: rest?.totalSeconds ?? 0,
    adjustRest: (seconds: number) => setRest(rest && adjustRest(rest, seconds, Date.now())),
    skipRest: () => setRest(null),
  }
}
