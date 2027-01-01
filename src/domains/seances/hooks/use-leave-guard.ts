import { useRef } from 'react'
import { useBlocker } from 'react-router-dom'

type UseLeaveGuardOptions = {
  isDirty: boolean
  // Écrans qui font partie de la modification en cours : on peut y aller librement
  allowedPathPrefix?: string
}

// Retient la navigation (bouton, geste de retour) tant que des changements ne sont pas enregistrés.
export const useLeaveGuard = ({ isDirty, allowedPathPrefix }: UseLeaveGuardOptions) => {
  const isReleased = useRef(false)

  const blocker = useBlocker(
    ({ nextLocation }) =>
      isDirty &&
      !isReleased.current &&
      !(allowedPathPrefix && nextLocation.pathname.startsWith(allowedPathPrefix)),
  )

  return {
    isBlocked: blocker.state === 'blocked',
    // À appeler juste avant de quitter l'écran volontairement, après un enregistrement
    release: () => {
      isReleased.current = true
    },
    stay: () => blocker.reset?.(),
    leave: () => blocker.proceed?.(),
  }
}
