import { describe, expect, it } from 'vitest'
import { DEFAULT_APP_SETTINGS } from '../data/default-settings'
import type { AppSettings } from '../types/app-settings'
import { resolveSettings } from './resolve-settings'

describe('resolveSettings', () => {
  it('complète des réglages enregistrés avant la langue et le repos automatique', () => {
    const stored = {
      restAlert: false,
      keepScreenAwake: false,
      defaultRest: '2min30',
      postureRoutineEnabled: false,
    }

    expect(resolveSettings(stored)).toEqual({
      ...stored,
      language: DEFAULT_APP_SETTINGS.language,
      autoStartRest: true,
    })
  })

  it('garde les choix enregistrés', () => {
    const stored = { language: 'en', autoStartRest: false } as const

    expect(resolveSettings(stored)).toMatchObject(stored)
  })

  it('ignore une langue inconnue', () => {
    const stored = { language: 'de' } as unknown as Partial<AppSettings>

    expect(resolveSettings(stored).language).toBe(DEFAULT_APP_SETTINGS.language)
  })
})
