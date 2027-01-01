import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'
import { useNow } from '@shared/hooks/use-now'
import { playRestAlert } from '@shared/utils/alerts/rest-alert'
import { useLiveSessionStorage } from './use-live-session-storage'

const TICK_MS = 250
// Au retour sur l'app longtemps après la fin du repos, sonner n'aurait plus de sens.
const LATE_ALERT_MS = 5000

// Termine le repos et prévient, quel que soit l'écran ouvert.
export const useRestAlert = () => {
  const { settings } = useAppSettings()
  const { liveSession, saveLiveSession } = useLiveSessionStorage()
  const rest = liveSession?.rest ?? null

  const handleRestEnd = () => {
    if (!liveSession || !rest) {
      return
    }

    if (settings.restAlert && Date.now() - rest.endsAt < LATE_ALERT_MS) {
      playRestAlert()
    }

    saveLiveSession((stored) => ({ ...(stored ?? liveSession), rest: null }))
  }

  useNow({
    isTicking: rest !== null,
    intervalMs: TICK_MS,
    until: rest?.endsAt,
    onReachUntil: handleRestEnd,
  })
}
