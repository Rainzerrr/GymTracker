import { describe, expect, it } from 'vitest'
import type { SessionExercise } from '../types/session-exercise'
import { REST_CHOICES_SECONDS } from '../data/rest-options'
import {
  applyExerciseConfig,
  parseExerciseConfig,
  toRestLabel,
  toTargetLabel,
} from './exercise-config'
import { parseRestSeconds } from './parse-rest-seconds'

const exercise: SessionExercise = {
  id: 'a',
  libraryExerciseId: 'face-pull-poulie',
  name: 'Face pull',
  thumbnailUrl: '',
  targetLabel: '4 x 12 à 15 lentes',
  restLabel: 'Repos 90s',
  linkedToNext: false,
}

describe('réglages d’un exercice', () => {
  it.each(['3 × 8-12', '4 × 10', '3 × Max'])('relit ce qu’il écrit : %s', (label) => {
    expect(toTargetLabel(parseExerciseConfig(label, 'repos 90s'))).toBe(label)
  })

  it.each(REST_CHOICES_SECONDS)('relit un repos de %i secondes', (seconds) => {
    expect(parseRestSeconds(toRestLabel(seconds))).toBe(seconds)
  })

  it('ne réécrit que le réglage modifié', () => {
    const config = parseExerciseConfig(exercise.targetLabel, exercise.restLabel)
    const next = applyExerciseConfig(exercise, { ...config, restSeconds: 150 })

    expect(next.targetLabel).toBe(exercise.targetLabel)
    expect(next.restLabel).toBe('repos 2min30')
  })
})
