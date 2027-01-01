import type { SessionFocus } from '../types/session-focus'
import { detectSessionFocus } from './detect-session-focus'

// Une photo de l'app enregistrée avec une séance n'est qu'une photo par défaut, parfois retirée
// depuis : on la choisit à nouveau.
const APP_IMAGES_FOLDER = '/images/'

const FOCUS_IMAGE_URLS: Record<SessionFocus, string> = {
  push: '/images/athletes/ecarte-poulie-vis-a-vis.webp',
  pull: '/images/athletes/tractions-pronation.webp',
  upper: '/images/athletes/curl-barre.webp',
  lower: '/images/athletes/squat-barre-libre.webp',
  'full-body': '/images/athletes/charge-disque.webp',
}

export const DEFAULT_SESSION_IMAGE_URL = FOCUS_IMAGE_URLS['full-body']

export const resolveSessionImageUrl = (
  imageUrl: string,
  exercises: { libraryExerciseId: string }[],
): string => {
  if (imageUrl && !imageUrl.startsWith(APP_IMAGES_FOLDER)) {
    return imageUrl
  }

  // Only libraryExerciseId is read, so log entries can be resolved too.
  const focus = detectSessionFocus(exercises)

  return focus ? FOCUS_IMAGE_URLS[focus] : DEFAULT_SESSION_IMAGE_URL
}
