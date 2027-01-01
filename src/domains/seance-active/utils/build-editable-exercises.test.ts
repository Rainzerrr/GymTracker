import { describe, expect, it } from 'vitest'
import type { SessionExercise } from '@domains/seances/types/session-exercise'
import type { ExerciseLogEntry } from '../types/exercise-log-entry'
import { buildEditableExercises } from './build-editable-exercises'

const program: SessionExercise[] = [
  {
    id: 'a',
    libraryExerciseId: 'curl-barre',
    name: 'Curl barre',
    thumbnailUrl: '',
    targetLabel: '3 × 8-12',
    restLabel: 'Repos 90s',
    linkedToNext: false,
  },
]

const neverDone = () => ({ lastSets: [], prefill: { weight: 20, reps: 8 } })

describe('buildEditableExercises', () => {
  it('garde les séries en plus, le RIR et les exercices hors programme d’une séance faite', () => {
    const logged: ExerciseLogEntry[] = [
      {
        libraryExerciseId: 'rowing-barre',
        name: 'Rowing barre',
        thumbnailUrl: '',
        muscleGroup: 'dos',
        note: 'prise large',
        sets: [60, 60, 65, 65].map((weight) => ({ weight, reps: 8, rir: '1' as const })),
      },
    ]

    const [exercise, ...others] = buildEditableExercises(program, logged, neverDone)

    expect(others).toHaveLength(0)
    expect(exercise).toMatchObject(logged[0])
  })

  it('part du programme pour une séance oubliée', () => {
    const [exercise] = buildEditableExercises(program, undefined, neverDone)

    expect(exercise.name).toBe('Curl barre')
    expect(exercise.sets).toEqual(Array(3).fill({ weight: 20, reps: 8, rir: null }))
  })

  it('préremplit une séance oubliée avec la dernière fois', () => {
    const lastSets = [
      { weight: 30, reps: 10, rir: '2' as const },
      { weight: 30, reps: 9, rir: '1' as const },
    ]
    const [exercise] = buildEditableExercises(program, undefined, () => ({
      ...neverDone(),
      lastSets,
    }))

    expect(exercise.sets).toEqual([...lastSets, lastSets[1]])
  })
})
