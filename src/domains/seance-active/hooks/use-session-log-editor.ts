import { useState } from 'react'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import { deriveActiveExercises } from '../utils/derive-active-exercises'
import { estimateSessionMinutes } from '@domains/seances/utils/estimate-session-duration'
import { isBodyweightEquipment } from '@domains/seances/utils/is-bodyweight-equipment'
import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import { useSessionLog } from './use-session-log'
import { buildEditableExercises } from '../utils/build-editable-exercises'
import { buildLoggedExercises } from '../utils/build-logged-exercises'
import type { EditableExercise } from '../types/editable-exercise'
import type { SetLogEntry } from '../types/set-log-entry'

const parseDate = (dateIso: string | undefined) => {
  const date = dateIso ? new Date(dateIso) : new Date()

  return Number.isNaN(date.getTime()) ? new Date() : date
}

export const useSessionLogEditor = (sessionId: string | undefined, dateIso: string | undefined) => {
  const { getSession } = useSessions()
  const { getEntryForDate, upsertSessionLogForDate } = useSessionLog()

  const session = sessionId ? getSession(sessionId) : undefined
  const date = parseDate(dateIso)
  const existingEntry = getEntryForDate(date)

  const todayMidnight = new Date()
  todayMidnight.setHours(0, 0, 0, 0)
  const isFutureDate = date.getTime() > todayMidnight.getTime()

  const [exercises, setExercises] = useState<EditableExercise[]>(() =>
    buildEditableExercises(session?.exercises ?? [], existingEntry?.exercises),
  )

  const updateExercise = (exerciseIndex: number, patch: Partial<EditableExercise>) =>
    setExercises((current) =>
      current.map((exercise, index) =>
        index === exerciseIndex ? { ...exercise, ...patch } : exercise,
      ),
    )

  // On ne touche qu'à l'identité de l'exercice : les séries et la note restent intactes.
  const swapExercise = (exerciseIndex: number, exercise: LibraryExercise) =>
    updateExercise(exerciseIndex, {
      libraryExerciseId: exercise.id,
      name: exercise.name,
      thumbnailUrl: exercise.thumbnailUrl,
      muscleGroup: exercise.muscleGroup,
      isBodyweight: isBodyweightEquipment(exercise.equipment),
    })

  const updateSet = (
    exerciseIndex: number,
    setIndex: number,
    field: keyof Pick<SetLogEntry, 'weight' | 'reps'>,
    value: number,
  ) =>
    updateExercise(exerciseIndex, {
      sets: exercises[exerciseIndex].sets.map((set, index) =>
        index === setIndex ? { ...set, [field]: value } : set,
      ),
    })

  const save = () => {
    if (!session || isFutureDate) {
      return
    }

    upsertSessionLogForDate(date, {
      sessionName: existingEntry?.sessionName ?? session.name,
      imageUrl: existingEntry?.imageUrl ?? session.imageUrl,
      // La durée chronométrée fait foi ; on n'estime que pour une séance saisie après coup.
      durationMinutes:
        existingEntry?.durationMinutes ??
        estimateSessionMinutes(deriveActiveExercises(session.exercises)),
      exercises: buildLoggedExercises(
        exercises,
        exercises.map((exercise) => exercise.sets),
      ),
    })
  }

  return { session, isFutureDate, exercises, updateSet, swapExercise, save }
}
