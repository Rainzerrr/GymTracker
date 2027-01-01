import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import { isArray } from '@shared/utils/storage/guards'
import { resolveSessionImageUrl } from '@domains/seances/utils/default-session-image'
import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import type { SessionLogEntry } from '../types/session-log-entry'
import { linkEntriesToSession } from '../utils/session-entries'

const STORAGE_KEY = 'seance-active/session-log'

const createId = () => `log-${Date.now()}`

// Les entrées enregistrées avant les photos par focus peuvent encore pointer vers l'ancienne image
// par défaut. Le résultat est gardé par référence : tous les écrans partagent le même tableau tant
// que l'historique ne change pas, ce qui évite de recalculer ce qui en dérive (index de
// performances notamment).
const resolvedLogs = new WeakMap<SessionLogEntry[], SessionLogEntry[]>()

const resolveSessionLog = (stored: SessionLogEntry[]): SessionLogEntry[] => {
  const cached = resolvedLogs.get(stored)

  if (cached) {
    return cached
  }

  const resolved = stored.map((entry) => ({
    ...entry,
    imageUrl: resolveSessionImageUrl(entry.imageUrl, entry.exercises),
  }))
  resolvedLogs.set(stored, resolved)

  return resolved
}

export const useSessionLog = () => {
  const [storedSessionLog, setSessionLog] = useLocalStorageState<SessionLogEntry[]>(
    STORAGE_KEY,
    [],
    { isValid: isArray<SessionLogEntry> },
  )

  const sessionLog = resolveSessionLog(storedSessionLog)

  const logSession = (entry: SessionLogEntry) => {
    setSessionLog([...storedSessionLog, entry])
  }

  const removeSessionLogEntry = (id: string) => {
    setSessionLog(storedSessionLog.filter((entry) => entry.id !== id))
  }

  // Corrige l'exercice loggé a posteriori (mauvais choix pendant la séance) sans
  // toucher aux séries ni à la note déjà enregistrées pour ce créneau.
  const replaceExerciseInEntry = (
    entryId: string,
    exerciseIndex: number,
    exercise: LibraryExercise,
  ) => {
    setSessionLog(
      storedSessionLog.map((log) =>
        log.id === entryId
          ? {
              ...log,
              exercises: log.exercises.map((loggedExercise, index) =>
                index === exerciseIndex
                  ? {
                      ...loggedExercise,
                      libraryExerciseId: exercise.id,
                      name: exercise.name,
                      thumbnailUrl: exercise.thumbnailUrl,
                      muscleGroup: exercise.muscleGroup,
                    }
                  : loggedExercise,
              ),
            }
          : log,
      ),
    )
  }

  const getEntry = (id: string) => sessionLog.find((entry) => entry.id === id)

  // La plus récente, s'il y en a plusieurs le même jour.
  const getEntryForDate = (date: Date) =>
    sessionLog.findLast(
      (entry) => new Date(entry.completedAt).toDateString() === date.toDateString(),
    )

  const updateSessionLogEntry = (id: string, patch: Partial<SessionLogEntry>) => {
    setSessionLog(storedSessionLog.map((log) => (log.id === id ? { ...log, ...patch } : log)))
  }

  const addSessionLogForDate = (date: Date, entry: Omit<SessionLogEntry, 'id' | 'completedAt'>) =>
    logSession({ id: createId(), completedAt: date.toISOString(), ...entry })

  const linkEntries = (session: { id: string; name: string }) =>
    setSessionLog(linkEntriesToSession(storedSessionLog, session))

  return {
    sessionLog,
    linkEntries,
    logSession,
    removeSessionLogEntry,
    replaceExerciseInEntry,
    getEntry,
    getEntryForDate,
    addSessionLogForDate,
    updateSessionLogEntry,
  }
}
