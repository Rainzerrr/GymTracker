import { getLibraryExercise } from '@domains/seances/hooks/use-exercise-library'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import type { WorkoutSession } from '@domains/seances/types/workout-session'
import { toTargetLabel } from '@domains/seances/utils/exercise-config'
import { SAMPLE_SESSIONS } from '../data/sample-sessions'
import type { SampleExercise } from '../types/sample-session'

const buildTargetLabel = ({ sets, isMax = false, minReps, maxReps }: SampleExercise) =>
  toTargetLabel({ sets, isMax, repsMin: minReps, repsMax: maxReps })

const buildSessionExercise = (sessionId: string, sample: SampleExercise): SessionExercise[] => {
  const exercise = getLibraryExercise(sample.libraryExerciseId)

  return exercise
    ? [
        {
          id: `${sessionId}-${exercise.id}`,
          libraryExerciseId: exercise.id,
          name: exercise.name,
          thumbnailUrl: exercise.thumbnailUrl,
          targetLabel: buildTargetLabel(sample),
          restLabel: sample.restLabel,
          linkedToNext: sample.linkedToNext ?? false,
        },
      ]
    : []
}

export const buildSampleWorkouts = (): WorkoutSession[] =>
  SAMPLE_SESSIONS.map(({ id, name, focusLabel, exercises }) => ({
    id,
    name,
    focusLabel,
    imageUrl: '',
    exercises: exercises.flatMap((exercise) => buildSessionExercise(id, exercise)),
  }))
