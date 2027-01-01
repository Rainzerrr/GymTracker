import { describe, expect, it } from 'vitest'
import { buildPickerValues } from './build-picker-values'

describe('buildPickerValues', () => {
  it('propose deux crans de chaque côté', () => {
    expect(buildPickerValues(60, 2.5, 0, 999)).toEqual([55, 57.5, 60, 62.5, 65])
  })

  it('vide les crans hors bornes', () => {
    expect(buildPickerValues(1, 1, 1, 50)).toEqual([null, null, 1, 2, 3])
  })

  it('évite les erreurs d’arrondi des décimales', () => {
    expect(buildPickerValues(0.3, 0.1, 0, 9)).toEqual([0.1, 0.2, 0.3, 0.4, 0.5])
  })
})
