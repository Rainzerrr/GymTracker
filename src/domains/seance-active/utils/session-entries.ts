import type { SessionLogEntry } from '../types/session-log-entry'

type SessionIdentity = { id: string; name: string }

// Les entrées enregistrées avant l'ajout de l'identifiant ne se retrouvent que par leur nom.
export const isEntryOfSession = (entry: SessionLogEntry, { id, name }: SessionIdentity): boolean =>
  entry.sessionId ? entry.sessionId === id : entry.sessionName === name

export const findLastEntry = (sessionLog: SessionLogEntry[], session: SessionIdentity) =>
  sessionLog
    .filter((entry) => isEntryOfSession(entry, session))
    .reduce<SessionLogEntry | undefined>(
      (latest, entry) => (!latest || entry.completedAt > latest.completedAt ? entry : latest),
      undefined,
    )

// Avant de renommer une séance, rattache-lui ses anciennes entrées pour ne pas perdre son historique.
export const linkEntriesToSession = (
  sessionLog: SessionLogEntry[],
  session: SessionIdentity,
): SessionLogEntry[] =>
  sessionLog.map((entry) =>
    !entry.sessionId && isEntryOfSession(entry, session)
      ? { ...entry, sessionId: session.id }
      : entry,
  )
