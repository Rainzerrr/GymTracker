import type { SampleExercise, SampleSession } from '../types/sample-session'

const SHORT_REST = '60s'
const MEDIUM_REST = '90s'
const LONG_REST = '120s'

type Reps = [min: number, max: number]
type Load = [startKg: number, stepKg: number]

const exercise = (
  libraryExerciseId: string,
  sets: number,
  [minReps, maxReps]: Reps,
  [startKg, stepKg]: Load,
  restLabel = MEDIUM_REST,
): SampleExercise => ({
  libraryExerciseId,
  sets,
  minReps,
  maxReps,
  startKg,
  stepKg,
  restLabel,
})

const supersetWithNext = (sample: SampleExercise): SampleExercise => ({
  ...sample,
  linkedToNext: true,
})

export const SAMPLE_SESSIONS: SampleSession[] = [
  {
    id: 'exemple-push',
    name: 'Push A',
    focusLabel: 'Push',
    averageMinutes: 64,
    exercises: [
      exercise('developpe-couche-barre', 4, [6, 8], [67.5, 2.5], LONG_REST),
      exercise('developpe-militaire-halteres', 3, [8, 10], [20, 2]),
      exercise('ecarte-poulie-vis-a-vis', 3, [10, 12], [15, 2.5]),
      supersetWithNext(exercise('elevations-laterales', 3, [12, 15], [8, 1], SHORT_REST)),
      exercise('extension-triceps-corde-poulie', 3, [10, 12], [22.5, 2.5], SHORT_REST),
    ],
  },
  {
    id: 'exemple-pull',
    name: 'Pull A',
    focusLabel: 'Pull',
    averageMinutes: 61,
    exercises: [
      exercise('tractions-pronation', 4, [6, 12], [0, 0], LONG_REST),
      exercise('rowing-poulie-basse', 3, [8, 10], [55, 5]),
      exercise('tirage-vertical-poulie', 3, [10, 12], [50, 2.5]),
      exercise('face-pull-poulie', 3, [12, 15], [20, 2.5], SHORT_REST),
      exercise('curl-barre', 3, [8, 10], [27.5, 2.5], SHORT_REST),
    ],
  },
  {
    id: 'exemple-lower',
    name: 'Lower A',
    focusLabel: 'Lower',
    averageMinutes: 68,
    exercises: [
      exercise('squat-barre-libre', 4, [6, 8], [82.5, 5], LONG_REST),
      exercise('solevele-terre-roumain', 3, [8, 10], [75, 5], LONG_REST),
      exercise('leg-extension', 3, [10, 12], [45, 5]),
      exercise('leg-curl-allonge', 3, [10, 12], [35, 2.5]),
      exercise('mollets-debout', 4, [12, 15], [70, 5], SHORT_REST),
    ],
  },
  {
    id: 'exemple-upper',
    name: 'Upper B',
    focusLabel: 'Upper',
    averageMinutes: 57,
    exercises: [
      exercise('presse-pectoraux-machine', 3, [8, 10], [60, 5]),
      exercise('tirage-horizontal-machine', 3, [8, 10], [50, 5]),
      exercise('shrug-halteres', 3, [10, 12], [26, 2]),
      supersetWithNext(exercise('curl-halteres-alterne', 3, [8, 12], [12, 1], SHORT_REST)),
      exercise('extension-triceps-poulie', 3, [10, 12], [25, 2.5], SHORT_REST),
    ],
  },
]

export const SAMPLE_WEEKS = 12

// Jours d'entraînement comptés depuis aujourd'hui : il y a ainsi toujours une séance à faire le jour
// où l'on charge les exemples.
export const TRAINING_DAY_OFFSETS = [0, 2, 3, 5]

// Séances sautées, comptées depuis la plus ancienne : personne ne vient à chaque fois.
export const SKIPPED_SESSIONS = [6, 15, 16, 29, 37]

export const SAMPLE_FIRST_NAME = 'Alex'
export const SAMPLE_START_WEIGHT_KG = 81.4
