import { beforeAll, describe, expect, it } from 'vitest'
import i18n from '@shared/i18n/i18n'
import libraryData from '../data/exercise-library.json'
import fr from '../translations/fr.json'
import type { LibraryExercise } from '../types/library-exercise'
import { filterExercises } from './filter-exercises'

const library = libraryData as LibraryExercise[]

beforeAll(() => {
  i18n.addResourceBundle('fr', 'seances', fr)
})

describe('filterExercises', () => {
  it('rend toute la bibliothèque sans recherche ni filtre', () => {
    expect(filterExercises(library, '  ', 'all')).toHaveLength(library.length)
  })

  it('ignore les accents et l’ordre des mots', () => {
    const ids = filterExercises(library, 'COUCHE developpe', 'all').map(({ id }) => id)

    expect(ids).toContain('developpe-couche-barre')
  })

  it('cherche aussi dans le matériel, à l’intérieur du muscle choisi', () => {
    const results = filterExercises(library, 'poulie', 'dos')

    expect(results.length).toBeGreaterThan(0)
    expect(results.every(({ muscleGroup }) => muscleGroup === 'dos')).toBe(true)
  })

  it('ne cherche qu’en début de mot', () => {
    const results = filterExercises(library, 'dos', 'all')

    expect(results.length).toBeGreaterThan(0)
    expect(results.some(({ muscleGroup }) => muscleGroup === 'abdos')).toBe(false)
  })

  it('rend une liste vide quand rien ne correspond', () => {
    expect(filterExercises(library, 'zzz', 'all')).toEqual([])
  })
})
