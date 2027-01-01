import type { ExerciseLogEntry } from '@domains/seance-active/types/exercise-log-entry'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import {
  SAMPLE_SESSIONS,
  SAMPLE_WEEKS,
  SKIPPED_SESSIONS,
  TRAINING_DAY_OFFSETS,
} from '../data/sample-sessions'
import type { SampleExercise, SampleSession } from '../types/sample-session'
import { addDays } from './build-sample-plan'
import { buildSampleSets } from './build-sample-sets'

const DAYS_PER_WEEK = 7
const NOTE_EVERY = 5

const buildExerciseLog = (
  sample: SampleExercise,
  occurrence: number,
  note: string | undefined,
): ExerciseLogEntry[] => {
  const exercise = getLibraryExercise(sample.libraryExerciseId)

  return exercise
    ? [
        {
          libraryExerciseId: exercise.id,
          name: exercise.name,
          thumbnailUrl: exercise.thumbnailUrl,
          muscleGroup: exercise.muscleGroup,
          sets: buildSampleSets(sample, occurrence),
          ...(note ? { note } : {}),
        },
      ]
    : []
}

const getCompletedAt = (day: Date, index: number) => {
  const completedAt = new Date(day)
  completedAt.setHours(18 + (index % 3), (index * 13) % 60, 0, 0)

  return completedAt.toISOString()
}

const listPastSessions = (today: Date): { session: SampleSession; day: Date }[] =>
  Array.from({ length: SAMPLE_WEEKS }, (_unused, week) =>
    TRAINING_DAY_OFFSETS.map((offset, index) => ({
      session: SAMPLE_SESSIONS[index],
      day: addDays(today, (week - SAMPLE_WEEKS) * DAYS_PER_WEEK + offset),
    })),
  )
    .flat()
    .filter((_past, index) => !SKIPPED_SESSIONS.includes(index))

// Historique des semaines passées, de la plus ancienne séance à la plus récente.
export const buildSampleLog = (today: Date, notes: string[]): SessionLogEntry[] => {
  const occurrences = new Map<string, number>()

  const countOccurrence = (id: string) => {
    const occurrence = occurrences.get(id) ?? 0
    occurrences.set(id, occurrence + 1)

    return occurrence
  }

  return listPastSessions(today).map(({ session, day }, index) => {
    const note = index % NOTE_EVERY === 0 ? notes[(index / NOTE_EVERY) % notes.length] : undefined

    return {
      id: `exemple-log-${index}`,
      sessionId: session.id,
      sessionName: session.name,
      imageUrl: '',
      durationMinutes: session.averageMinutes - 6 + ((index * 5) % 13),
      completedAt: getCompletedAt(day, index),
      exercises: session.exercises.flatMap((exercise, position) =>
        buildExerciseLog(
          exercise,
          countOccurrence(exercise.libraryExerciseId),
          position === 0 ? note : undefined,
        ),
      ),
    }
  })
}
