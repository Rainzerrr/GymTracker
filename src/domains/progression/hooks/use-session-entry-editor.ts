import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import { useSessions } from '@domains/seances/hooks/use-sessions'

const toLocalMidnight = (iso: string): Date => {
  const date = new Date(iso)
  date.setHours(0, 0, 0, 0)

  return date
}

// Correction d'une séance passée. Le journal se met à jour par jour : quand deux séances ont été
// faites le même jour, seule la première se corrige (`canEditSets`), pour ne pas écraser l'autre.
export const useSessionEntryEditor = (entry: SessionLogEntry) => {
  const { sessions } = useSessions()
  const {
    getEntryForDate,
    upsertSessionLogForDate,
    replaceExerciseInEntry,
    removeSessionLogEntry,
  } = useSessionLog()

  const day = toLocalMidnight(entry.completedAt)
  const canEditSets = getEntryForDate(day)?.id === entry.id
  const program = sessions.find(({ name }) => name === entry.sessionName)
  // L'entrée suffit à retrouver la séance, même si son programme a été renommé ou supprimé.
  const correctionPath = `/seance-log/${program?.id ?? '-'}?entry=${entry.id}`

  // Un exercice sans aucune série n'a plus rien à dire dans l'historique.
  const updateSets = (exerciseIndex: number, sets: SetLogEntry[]) =>
    upsertSessionLogForDate(day, {
      sessionName: entry.sessionName,
      imageUrl: entry.imageUrl,
      durationMinutes: entry.durationMinutes,
      exercises: entry.exercises
        .map((exercise, index) => (index === exerciseIndex ? { ...exercise, sets } : exercise))
        .filter(({ sets: remaining }) => remaining.length > 0),
    })

  return {
    canEditSets,
    correctionPath,
    updateSets,
    replaceExercise: replaceExerciseInEntry,
    remove: () => removeSessionLogEntry(entry.id),
  }
}
