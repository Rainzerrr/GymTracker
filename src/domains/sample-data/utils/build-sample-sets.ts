import type { RirValue } from '@domains/seance-active/types/rir-value'
import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import type { SampleExercise } from '../types/sample-session'

const SESSIONS_PER_LOAD = 4
const TOUGH_DAY_EVERY = 7
const RIR_FROM_LAST_SET: RirValue[] = ['0', '1', '2', '2']

const isToughDay = (occurrence: number) => occurrence % TOUGH_DAY_EVERY === TOUGH_DAY_EVERY - 1

const getFirstSet = (exercise: SampleExercise, occurrence: number) => {
  const { minReps, maxReps, startKg, stepKg } = exercise

  // Au poids du corps, on gagne une répétition une séance sur deux.
  if (startKg === 0) {
    return { weight: 0, reps: Math.min(maxReps, minReps + Math.floor(occurrence / 2)) }
  }

  // Double progression : on monte les répétitions à charge égale, puis on ajoute du poids.
  const step = occurrence % SESSIONS_PER_LOAD
  const gainedReps = Math.round((step * (maxReps - minReps)) / (SESSIONS_PER_LOAD - 1))

  return {
    weight: startKg + stepKg * Math.floor(occurrence / SESSIONS_PER_LOAD),
    reps: minReps + gainedReps,
  }
}

// Séries de la énième fois où l'exercice est fait. La fatigue coûte une répétition toutes les deux
// séries, et un jour sans une de plus.
export const buildSampleSets = (exercise: SampleExercise, occurrence: number): SetLogEntry[] => {
  const first = getFirstSet(exercise, occurrence)
  const toughDayLoss = isToughDay(occurrence) ? 1 : 0

  return Array.from({ length: exercise.sets }, (_unused, setIndex) => ({
    weight: first.weight,
    reps: Math.max(1, first.reps - Math.ceil(setIndex / 2) - toughDayLoss),
    rir: exercise.isMax ? '0' : (RIR_FROM_LAST_SET[exercise.sets - 1 - setIndex] ?? null),
  }))
}
