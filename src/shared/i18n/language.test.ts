import { describe, expect, it } from 'vitest'
import { detectLanguage } from './language'

describe('detectLanguage', () => {
  it('suit la langue du téléphone, anglais pour les langues non traduites', () => {
    expect(detectLanguage('fr-CA')).toBe('fr')
    expect(detectLanguage('en-US')).toBe('en')
    expect(detectLanguage('de-DE')).toBe('en')
  })

  it('reste en français quand la langue est inconnue', () => {
    expect(detectLanguage(undefined)).toBe('fr')
  })
})
