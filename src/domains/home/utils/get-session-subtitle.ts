import type { TFunction } from 'i18next'
import type { SessionAction } from '../types/session-action'
import { formatWeekdayTitle } from './format-weekday'

const SUBTITLE_KEYS = {
  start: 'subtitle.planned',
  preview: 'subtitle.planned',
  resume: 'subtitle.resume',
  view: 'subtitle.done',
  log: 'subtitle.missed',
} as const satisfies Record<SessionAction, string>

// « Vendredi, 4 exercices », « Mercredi, séance manquée »…
export const getSessionSubtitle = (
  t: TFunction<'home'>,
  date: Date,
  action: SessionAction,
  exerciseCount: number,
): string => t(SUBTITLE_KEYS[action], { day: formatWeekdayTitle(date), count: exerciseCount })
