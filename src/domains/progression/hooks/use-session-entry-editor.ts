import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import { isEntryOfSession } from '@domains/seance-active/utils/session-entries'
import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import { useSessions } from '@domains/seances/hooks/use-sessions'

// Correction d'une séance passée, sans toucher aux autres séances du même jour.
export const useSessionEntryEditor = (entry: SessionLogEntry) => {
  const { sessions } = useSessions()
  const { updateSessionLogEntry, replaceExerciseInEntry, removeSessionLogEntry } = useSessionLog()

  const program = sessions.find((session) => isEntryOfSession(entry, session))
  // L'entrée suffit à retrouver la séance, même si son programme a été renommé ou supprimé.
  const correctionPath = `/seance-log/${program?.id ?? '-'}?entry=${entry.id}`

  const remove = () => removeSessionLogEntry(entry.id)

  // Un exercice sans aucune série n'a plus rien à dire dans l'historique, une séance vide non plus.
  const updateSets = (exerciseIndex: number, sets: SetLogEntry[]) => {
    const exercises = entry.exercises
      .map((exercise, index) => (index === exerciseIndex ? { ...exercise, sets } : exercise))
      .filter(({ sets: remaining }) => remaining.some(({ reps }) => reps > 0))

    if (exercises.length === 0) {
      remove()
      return
    }

    updateSessionLogEntry(entry.id, { exercises })
  }

  return {
    correctionPath,
    updateSets,
    replaceExercise: (exerciseIndex: number, replacement: LibraryExercise) =>
      replaceExerciseInEntry(entry.id, exerciseIndex, replacement),
    remove,
  }
}
