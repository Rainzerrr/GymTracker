import { beforeAll, describe, expect, it } from 'vitest'
import i18n from '@shared/i18n/i18n'
import library from '../data/exercise-library.json'
import en from '../translations/en.json'
import fr from '../translations/fr.json'
import { MUSCLE_GROUPS } from '../types/muscle-group'
import { SESSION_FOCUS_LABELS } from '../types/session-focus'
import { getEquipmentLabel } from './get-equipment-label'
import { getFocusLabel } from './get-focus-label'
import { getMuscleLabel } from './get-muscle-label'

beforeAll(() => {
  i18n.addResourceBundle('fr', 'seances', fr)
  i18n.addResourceBundle('en', 'seances', en)
})

describe('noms affichés', () => {
  it('traduit chaque matériel, muscle et type de séance enregistré', () => {
    const equipments = new Set(library.map((exercise) => exercise.equipment))

    expect([...equipments].filter((equipment) => !(equipment in en.equipment))).toEqual([])
    expect(MUSCLE_GROUPS.filter((group) => !(group in en.muscleGroups))).toEqual([])
    expect(Object.values(SESSION_FOCUS_LABELS).filter((label) => !(label in en.focus))).toEqual([])
  })

  it('suit la langue de l’app', async () => {
    await i18n.changeLanguage('en')
    expect(getEquipmentLabel('Poulie')).toBe('Cable')
    expect(getMuscleLabel('dos')).toBe('Back')
    expect(getFocusLabel('Lower')).toBe('Lower body')

    await i18n.changeLanguage('fr')
    expect(getEquipmentLabel('Poulie')).toBe('Poulie')
    expect(getFocusLabel('Lower')).toBe('Bas du corps')
  })

  it('garde le nom enregistré quand il est inconnu', () => {
    expect(getFocusLabel('Cardio')).toBe('Cardio')
  })
})
