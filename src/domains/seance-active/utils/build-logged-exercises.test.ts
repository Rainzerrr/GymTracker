import { describe, expect, it } from 'vitest'
import { buildLoggedExercises } from './build-logged-exercises'

const exercise = {
  libraryExerciseId: 'curl-barre',
  name: 'Curl barre',
  thumbnailUrl: '',
  muscleGroup: 'bras' as const,
}
const emptySet = { weight: 0, reps: 0, rir: null }

describe('buildLoggedExercises', () => {
  it('ignore les séries sans répétition', () => {
    const doneSet = { weight: 30, reps: 10, rir: '2' as const }

    const [logged] = buildLoggedExercises([exercise], [[doneSet, emptySet]])

    expect(logged.sets).toEqual([doneSet])
  })

  it('n’enregistre pas un exercice dont aucune série n’a été faite', () => {
    expect(buildLoggedExercises([exercise], [[emptySet, emptySet]])).toEqual([])
  })
})
