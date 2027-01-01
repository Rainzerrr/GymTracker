import type { AppSettings } from '../types/app-settings'

export const DEFAULT_APP_SETTINGS: AppSettings = {
  // Des réglages enregistrés sans langue datent d'une app uniquement en français.
  language: 'fr',
  autoStartRest: true,
  restAlert: true,
  keepScreenAwake: true,
  defaultRest: '90s',
  postureRoutineEnabled: true,
}
