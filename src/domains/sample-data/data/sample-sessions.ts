import type { SampleExercise, SampleSession } from '../types/sample-session'

const SHORT_REST = '90s'
const LONG_REST = '180s'

type Load = [startKg: number, stepKg: number]

// Mouvement polyarticulaire : 6 à 8 répétitions et un long repos.
const compound = (libraryExerciseId: string, [startKg, stepKg]: Load): SampleExercise => ({
  libraryExerciseId,
  sets: 2,
  minReps: 6,
  maxReps: 8,
  startKg,
  stepKg,
  restLabel: LONG_REST,
})

// Isolation : 8 à 10 répétitions et un repos plus court.
const isolation = (libraryExerciseId: string, load: Load): SampleExercise => ({
  ...compound(libraryExerciseId, load),
  minReps: 8,
  maxReps: 10,
  restLabel: SHORT_REST,
})

// Les quatre mouvements qui ouvrent chaque séance. Les tractions se font au maximum.
const MAIN_LIFTS: SampleExercise[] = [
  {
    libraryExerciseId: 'tractions-pronation',
    sets: 4,
    isMax: true,
    minReps: 7,
    maxReps: 13,
    startKg: 0,
    stepKg: 0,
    restLabel: LONG_REST,
  },
  compound('dips-lestes', [10, 2.5]),
  compound('tirage-horizontal-unilateral', [35, 2.5]),
  compound('developpe-incline-halteres', [24, 2]),
]

export const SAMPLE_SESSIONS: SampleSession[] = [
  {
    id: 'exemple-upper-a',
    name: 'Upper A',
    focusLabel: 'Upper',
    averageMinutes: 64,
    exercises: [
      ...MAIN_LIFTS,
      isolation('elevations-laterales', [8, 1]),
      isolation('curl-incline-unilateral-haltere', [10, 1]),
      isolation('extension-triceps-overhead-unilaterale-poulie', [10, 1.25]),
    ],
  },
  {
    id: 'exemple-upper-b',
    name: 'Upper B',
    focusLabel: 'Upper',
    averageMinutes: 62,
    exercises: [
      ...MAIN_LIFTS,
      isolation('elevations-laterales', [8, 1]),
      isolation('curl-marteau-halteres', [14, 2]),
      isolation('extension-triceps-unilaterale-poulie', [12.5, 2.5]),
    ],
  },
  {
    id: 'exemple-upper-c',
    name: 'Upper C',
    focusLabel: 'Upper',
    averageMinutes: 65,
    exercises: [
      ...MAIN_LIFTS,
      isolation('butterfly-inverse-machine', [30, 5]),
      isolation('curl-concentration-haltere', [10, 1]),
      isolation('extension-triceps-overhead-unilaterale-poulie', [10, 1.25]),
    ],
  },
]

export const SAMPLE_WEEKS = 6

// Jours d'entraînement comptés depuis aujourd'hui : il y a ainsi toujours une séance à faire le jour
// où l'on charge les exemples.
export const TRAINING_DAY_OFFSETS = [0, 2, 4]

// Séances sautées, comptées depuis la plus ancienne : personne ne vient à chaque fois.
export const SKIPPED_SESSIONS = [7]

export const SAMPLE_FIRST_NAME = 'Alex'
export const SAMPLE_START_WEIGHT_KG = 81.4
