import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import type { SessionExercise } from '../types/session-exercise'
import { estimateSessionMinutes } from './estimate-session-duration'
import { parseRestSeconds } from './parse-rest-seconds'
import { parseSetCount } from './parse-set-count'

// L'historique retient le nom de la séance, pas son identifiant.
export const findLastEntry = (sessionLog: SessionLogEntry[], sessionName: string) =>
  sessionLog
    .filter((entry) => entry.sessionName === sessionName)
    .reduce<SessionLogEntry | undefined>(
      (latest, entry) => (!latest || entry.completedAt > latest.completedAt ? entry : latest),
      undefined,
    )

// La durée réelle de la dernière fois vaut mieux qu'une estimation.
export const getSessionMinutes = (
  exercises: SessionExercise[],
  lastEntry?: SessionLogEntry,
): number =>
  lastEntry?.durationMinutes ||
  estimateSessionMinutes(
    exercises.map(({ targetLabel, restLabel }) => ({
      setCount: parseSetCount(targetLabel),
      restSeconds: parseRestSeconds(restLabel),
    })),
  )
