import { detectLanguage } from '@shared/i18n/language'
import type { AppSettings } from '../types/app-settings'

export const DEFAULT_APP_SETTINGS: AppSettings = {
  language: detectLanguage(globalThis.navigator?.language),
  autoStartRest: true,
  restAlert: true,
  keepScreenAwake: true,
  defaultRest: '90s',
  postureRoutineEnabled: true,
}
