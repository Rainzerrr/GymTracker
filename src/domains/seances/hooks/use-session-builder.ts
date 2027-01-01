import { useState } from 'react'
import type { SessionExercise } from '../types/session-exercise'
import type { SessionDraft } from '../types/workout-session'
import { removeExercise } from '../utils/superset-order'
import { useSessionDraft } from './use-session-draft'

type Removal = { exercise: SessionExercise; previousDraft: SessionDraft }

// Écran « modifier une séance » : le brouillon, l'exercice ouvert et la dernière suppression, que
// l'on peut annuler tant que rien d'autre n'a changé.
export const useSessionBuilder = (sessionId: string) => {
  const session = useSessionDraft(sessionId)
  const { draft } = session
  const [openExerciseId, setOpenExerciseId] = useState<string | null>(null)
  const [removal, setRemoval] = useState<Removal | null>(null)

  const openExerciseIndex = draft.exercises.findIndex(({ id }) => id === openExerciseId)

  const removeOpenExercise = () => {
    setRemoval({ exercise: draft.exercises[openExerciseIndex], previousDraft: draft })
    session.setExercises(removeExercise(draft.exercises, openExerciseIndex))
    setOpenExerciseId(null)
  }

  const undoRemoval = () => {
    if (removal) {
      session.restoreDraft(removal.previousDraft)
      setRemoval(null)
    }
  }

  return {
    ...session,
    setName: (name: string) => {
      setRemoval(null)
      session.setName(name)
    },
    setExercises: (exercises: SessionExercise[]) => {
      setRemoval(null)
      session.setExercises(exercises)
    },
    openExerciseIndex,
    openExercise: setOpenExerciseId,
    closeExercise: () => setOpenExerciseId(null),
    removeOpenExercise,
    removedExercise: removal?.exercise,
    undoRemoval,
  }
}
