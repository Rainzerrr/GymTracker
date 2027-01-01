import { useActiveSessionSnapshot } from '@domains/seance-active/hooks/use-active-session-snapshot'
import { isSnapshotResumable } from '@domains/seance-active/utils/active-session-snapshot'
import type { WorkoutSession } from '@domains/seances/types/workout-session'

// La séance donnée est-elle déjà commencée, et encore reprenable ? Seul point de contact de
// l'accueil avec l'état de la séance en cours.
export const useIsSessionResumable = (session: WorkoutSession | undefined, now: Date): boolean => {
  const [snapshot] = useActiveSessionSnapshot()

  return isSnapshotResumable(snapshot, session?.id, session?.exercises.length ?? 0, now.getTime())
}
