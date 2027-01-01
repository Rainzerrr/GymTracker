import type { SessionFocus } from '../types/session-focus'
import { detectSessionFocus } from './detect-session-focus'

// Photos par défaut des versions précédentes, encore présentes dans les séances enregistrées.
const LEGACY_IMAGE_FOLDER = '/images/workouts/'

const FOCUS_IMAGE_URLS: Record<SessionFocus, string> = {
  push: '/images/athletes/elevations-laterales-machine.webp',
  pull: '/images/athletes/tirage-prise-serree-poulie.webp',
  upper: '/images/athletes/curl-halteres-alterne.webp',
  lower: '/images/athletes/leg-curl-debout-poulie.webp',
  'full-body': '/images/athletes/shrug-halteres.webp',
}

export const DEFAULT_SESSION_IMAGE_URL = FOCUS_IMAGE_URLS['full-body']

export const resolveSessionImageUrl = (
  imageUrl: string,
  exercises: { libraryExerciseId: string }[],
): string => {
  if (imageUrl && !imageUrl.startsWith(LEGACY_IMAGE_FOLDER)) {
    return imageUrl
  }

  // Only libraryExerciseId is read, so log entries can be resolved too.
  const focus = detectSessionFocus(exercises)

  return focus ? FOCUS_IMAGE_URLS[focus] : DEFAULT_SESSION_IMAGE_URL
}
