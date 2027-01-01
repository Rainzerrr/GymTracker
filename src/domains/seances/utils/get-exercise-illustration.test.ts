import { describe, expect, it } from 'vitest'
import { EXERCISE_ILLUSTRATIONS } from '../data/exercise-illustrations'
import { getLibraryExercise } from '../hooks/use-exercise-library'
import { getExerciseIllustration } from './get-exercise-illustration'

const athletePaths = Object.keys(import.meta.glob('/public/images/athletes/*.webp'))

describe('getExerciseIllustration', () => {
  it('donne l’icône du matériel quand il n’y a pas de photo', () => {
    expect(getExerciseIllustration('squat-barre-libre')).toEqual({
      imageUrl: null,
      icon: 'barbell',
    })
  })

  it.each(Object.entries(EXERCISE_ILLUSTRATIONS))('%s : exercice et image existent', (id, file) => {
    expect(getLibraryExercise(id)).toBeDefined()
    expect(athletePaths).toContain(`/public/images/athletes/${file}.webp`)
  })
})
