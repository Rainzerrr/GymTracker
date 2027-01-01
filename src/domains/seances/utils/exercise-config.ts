import type { ExerciseConfig } from '../types/exercise-config'
import type { SessionExercise } from '../types/session-exercise'
import { parseRepRange } from './parse-rep-range'
import { parseRestSeconds } from './parse-rest-seconds'
import { parseSetCount } from './parse-set-count'

export const DEFAULT_EXERCISE_CONFIG: ExerciseConfig = {
  sets: 3,
  isMax: false,
  repsMin: 10,
  repsMax: 12,
  restSeconds: 90,
}

// Les objectifs et repos sont enregistrés en texte, toujours dans ce format, quelle que soit la
// langue de l'app : « 3 × 8-12 », « 3 × Max », « repos 2min30 ».
export const toTargetLabel = ({
  sets,
  isMax,
  repsMin,
  repsMax,
}: Omit<ExerciseConfig, 'restSeconds'>): string => {
  if (isMax) {
    return `${sets} × Max`
  }

  return repsMin === repsMax ? `${sets} × ${repsMin}` : `${sets} × ${repsMin}-${repsMax}`
}

export const toRestLabel = (restSeconds: number): string => {
  if (restSeconds < 120) {
    return `repos ${restSeconds}s`
  }

  return `repos ${Math.floor(restSeconds / 60)}min${restSeconds % 60 || ''}`
}

export const parseExerciseConfig = (targetLabel: string, restLabel: string): ExerciseConfig => {
  const repRange = parseRepRange(targetLabel)

  return {
    sets: parseSetCount(targetLabel),
    isMax: repRange === null,
    repsMin: repRange?.min ?? DEFAULT_EXERCISE_CONFIG.repsMin,
    repsMax: repRange?.max ?? DEFAULT_EXERCISE_CONFIG.repsMax,
    restSeconds: parseRestSeconds(restLabel),
  }
}

// Un texte saisi à la main dans une ancienne version n'est réécrit que si son réglage change.
export const applyExerciseConfig = (
  exercise: SessionExercise,
  config: ExerciseConfig,
): SessionExercise => {
  const current = parseExerciseConfig(exercise.targetLabel, exercise.restLabel)
  const hasSameTarget = toTargetLabel(current) === toTargetLabel(config)
  const hasSameRest = current.restSeconds === config.restSeconds

  return {
    ...exercise,
    targetLabel: hasSameTarget ? exercise.targetLabel : toTargetLabel(config),
    restLabel: hasSameRest ? exercise.restLabel : toRestLabel(config.restSeconds),
  }
}
