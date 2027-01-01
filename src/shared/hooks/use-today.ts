import { useSyncExternalStore } from 'react'
import { getMsUntilMidnight } from '@shared/utils/date/get-ms-until-midnight'

const getStartOfToday = () => new Date().setHours(0, 0, 0, 0)

// Un minuteur est gelé quand l'app passe en arrière-plan : on revérifie aussi à son retour.
const subscribeToDayChange = (onChange: () => void) => {
  let timer: ReturnType<typeof setTimeout>

  const refresh = () => {
    clearTimeout(timer)
    timer = setTimeout(refresh, getMsUntilMidnight())
    onChange()
  }

  timer = setTimeout(refresh, getMsUntilMidnight())
  document.addEventListener('visibilitychange', refresh)

  return () => {
    clearTimeout(timer)
    document.removeEventListener('visibilitychange', refresh)
  }
}

// Le jour en cours (à minuit), tenu à jour même si l'app reste ouverte d'un jour à l'autre.
export const useToday = (): Date =>
  new Date(useSyncExternalStore(subscribeToDayChange, getStartOfToday))
