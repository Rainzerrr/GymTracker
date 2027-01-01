import { useState } from 'react'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import { getSessionMinutes } from '@domains/seances/utils/session-duration'
import { buildEditableExercises } from '../utils/build-editable-exercises'
import { buildLoggedExercises } from '../utils/build-logged-exercises'
import { findLastEntry } from '../utils/session-entries'
import { useEditableExercises } from './use-editable-exercises'
import { useExerciseHistory } from './use-exercise-history'
import { useSessionLog } from './use-session-log'

const parseDate = (dateIso: string | undefined) => {
  const date = dateIso ? new Date(dateIso) : new Date()

  return Number.isNaN(date.getTime()) ? new Date() : date
}

const isFuture = (date: Date) => {
  const endOfToday = new Date()
  endOfToday.setHours(23, 59, 59, 999)

  return date > endOfToday
}

type LogTarget = {
  sessionId: string | undefined
  dateIso: string | undefined
  // Séance précise de l'historique, quand il peut y en avoir plusieurs le même jour
  entryId: string | undefined
}

/**
 * Corrige une séance enregistrée, ou saisit après coup une séance oubliée. Dans le second cas, tout
 * est prérempli avec la dernière fois.
 */
export const useSessionLogEditor = ({ sessionId, dateIso, entryId }: LogTarget) => {
  const { getSession } = useSessions()
  const { sessionLog, getEntry, getEntryForDate, addSessionLogForDate, updateSessionLogEntry } =
    useSessionLog()
  const { lastSetsFor, prefillFor } = useExerciseHistory()

  const program = sessionId ? getSession(sessionId) : undefined
  const requestedDate = parseDate(dateIso)
  const entry = entryId ? getEntry(entryId) : getEntryForDate(requestedDate)
  const date = entry ? new Date(entry.completedAt) : requestedDate

  const previousFor = (exercise: SessionExercise) => ({
    lastSets: lastSetsFor(exercise.libraryExerciseId) ?? [],
    prefill: prefillFor(exercise),
  })
  const [initialExercises] = useState(() =>
    buildEditableExercises(program?.exercises ?? [], entry?.exercises, previousFor),
  )
  const editor = useEditableExercises(initialExercises, prefillFor)

  const [initialMinutes] = useState(
    () =>
      entry?.durationMinutes ||
      getSessionMinutes(program?.exercises ?? [], program && findLastEntry(sessionLog, program)),
  )
  const [durationMinutes, setDurationMinutes] = useState(initialMinutes)

  const save = () => {
    const exercises = buildLoggedExercises(
      editor.exercises,
      editor.exercises.map(({ sets }) => sets),
    )

    if (entry) {
      updateSessionLogEntry(entry.id, { exercises, durationMinutes })
      return
    }

    if (program) {
      addSessionLogForDate(date, {
        sessionId: program.id,
        sessionName: program.name,
        imageUrl: program.imageUrl,
        durationMinutes,
        exercises,
      })
    }
  }

  return {
    name: entry?.sessionName ?? program?.name,
    date,
    isRecorded: entry !== undefined,
    canEdit: !isFuture(date) && (entry !== undefined || program !== undefined),
    canSave: editor.exercises.some(({ sets }) => sets.length > 0),
    isDirty: editor.isDirty || durationMinutes !== initialMinutes,
    durationMinutes,
    setDurationMinutes,
    editor,
    save,
  }
}
