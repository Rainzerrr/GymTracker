import { describe, expect, it } from 'vitest'
import { formatTrainingDuration } from './format-training-duration'

describe('formatTrainingDuration', () => {
  it.each([
    [0, '0 min'],
    [45, '45 min'],
    [60, '1 h'],
    [125, '2 h 05'],
    [935, '15 h'],
  ])('%i minutes : %s', (minutes, label) => {
    expect(formatTrainingDuration(minutes)).toBe(label)
  })
})
