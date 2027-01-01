import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import { useSessions } from '@domains/seances/hooks/use-sessions'

// Correction d'une séance passée, sans toucher aux autres séances du même jour.
export const useSessionEntryEditor = (entry: SessionLogEntry) => {
  const { sessions } = useSessions()
  const { updateSessionLogEntry, replaceExerciseInEntry, removeSessionLogEntry } = useSessionLog()

  const program = sessions.find(({ name }) => name === entry.sessionName)
  // L'entrée suffit à retrouver la séance, même si son programme a été renommé ou supprimé.
  const correctionPath = `/seance-log/${program?.id ?? '-'}?entry=${entry.id}`

  // Un exercice sans aucune série n'a plus rien à dire dans l'historique.
  const updateSets = (exerciseIndex: number, sets: SetLogEntry[]) =>
    updateSessionLogEntry(entry.id, {
      exercises: entry.exercises
        .map((exercise, index) => (index === exerciseIndex ? { ...exercise, sets } : exercise))
        .filter(({ sets: remaining }) => remaining.length > 0),
    })

  return {
    correctionPath,
    updateSets,
    replaceExercise: replaceExerciseInEntry,
    remove: () => removeSessionLogEntry(entry.id),
  }
}
