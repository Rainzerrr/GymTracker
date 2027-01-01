import { describe, expect, it } from 'vitest'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import type { WorkoutSession } from '@domains/seances/types/workout-session'
import { SAMPLE_SESSIONS } from '../data/sample-sessions'
import { buildSampleValues } from './build-sample-values'

const TODAY = new Date(2027, 0, 1, 9, 30)
const values = buildSampleValues(TODAY, ['une note'])
const log = values['seance-active/session-log'] as SessionLogEntry[]
const workouts = values['seances/sessions'] as WorkoutSession[]

describe('historique d’exemple', () => {
  it('n’utilise que des exercices de la bibliothèque', () => {
    workouts.forEach((workout, index) =>
      expect(workout.exercises).toHaveLength(SAMPLE_SESSIONS[index].exercises.length),
    )
  })

  it('ne contient que des séances passées, dans l’ordre', () => {
    const dates = log.map((entry) => new Date(entry.completedAt).getTime())

    expect(dates).toEqual([...dates].sort((a, b) => a - b))
    expect(Math.max(...dates)).toBeLessThan(TODAY.getTime())
  })

  it('propose une séance le jour du chargement', () => {
    const friday = 4

    expect(values['seances/week-plan']).toMatchObject({ [friday]: SAMPLE_SESSIONS[0].id })
  })

  it('fait progresser les charges au fil des semaines', () => {
    const dipsLoads = log.map((entry) => entry.exercises[1].sets[0].weight)

    expect(dipsLoads.at(-1)).toBeGreaterThan(dipsLoads[0])
  })

  it('fait gagner des répétitions au poids du corps', () => {
    const pullUpReps = log.map((entry) => entry.exercises[0].sets[0].reps)

    expect(pullUpReps.at(-1)).toBeGreaterThan(pullUpReps[0])
  })

  it('vise le maximum aux tractions et couvre au moins un mois', () => {
    const firstDay = new Date(log[0].completedAt).getTime()

    expect(workouts.map((workout) => workout.exercises[0].targetLabel)).toEqual(
      workouts.map(() => '4 × Max'),
    )
    expect(TODAY.getTime() - firstDay).toBeGreaterThan(30 * 24 * 60 * 60 * 1000)
  })
})
