import { useResumableSession } from '@domains/seance-active/hooks/use-resumable-session'
import type { WorkoutSession } from '@domains/seances/types/workout-session'

// La séance donnée est-elle déjà commencée ? Seul point de contact de l'accueil avec l'état de la
// séance en cours.
export const useIsSessionResumable = (session: WorkoutSession | undefined): boolean => {
  const resumableSession = useResumableSession()

  return resumableSession !== null && resumableSession.sessionId === session?.id
}
