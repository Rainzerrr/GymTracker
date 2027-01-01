import { describe, expect, it } from 'vitest'
import type { SessionExercise } from '../types/session-exercise'
import type { SessionDraft, WorkoutSession } from '../types/workout-session'
import { withExercises } from './with-exercises'

const exercise = (libraryExerciseId: string): SessionExercise => ({
  id: libraryExerciseId,
  libraryExerciseId,
  name: libraryExerciseId,
  thumbnailUrl: '',
  targetLabel: '3 × 10',
  restLabel: 'repos 90s',
  linkedToNext: false,
})

const draft: SessionDraft = { name: '', focusLabel: '', imageUrl: '', exercises: [] }
const pull = [exercise('tirage-vertical-poulie')]
const push = [exercise('developpe-couche-barre')]

describe('withExercises', () => {
  it('nomme une nouvelle séance avec la première lettre libre', () => {
    const others = ['Pull A', 'Pull C'].map((name) => ({ ...draft, id: name, name }))

    expect(withExercises(draft, pull, others as WorkoutSession[]).name).toBe('Pull B')
  })

  it('adapte un nom automatique quand le type change', () => {
    const next = withExercises({ ...draft, name: 'Pull A', focusLabel: 'Pull' }, push, [])

    expect(next).toMatchObject({ name: 'Push A', focusLabel: 'Push' })
  })

  it('garde un nom choisi à la main', () => {
    const next = withExercises({ ...draft, name: 'Dos lourd', focusLabel: 'Pull' }, push, [])

    expect(next).toMatchObject({ name: 'Dos lourd', focusLabel: 'Push' })
  })
})
