import type { SessionFocus } from '../types/session-focus'
import { detectSessionFocus } from './detect-session-focus'

// Une photo de l'app enregistrée avec une séance n'est qu'une photo par défaut, parfois retirée
// depuis : on la choisit à nouveau.
const APP_IMAGES_FOLDER = '/images/'

// Plusieurs photos pour le haut du corps : un programme « Upper A, B, C » ne se répète pas.
const FOCUS_IMAGE_URLS: Record<SessionFocus, string[]> = {
  push: ['/images/athletes/ecarte-poulie-vis-a-vis.webp'],
  pull: ['/images/athletes/tractions-pronation.webp'],
  upper: [
    '/images/athletes/ecarte-poulie-vis-a-vis.webp',
    '/images/athletes/tractions-pronation.webp',
    '/images/athletes/curl-barre.webp',
    '/images/athletes/shrug-barre.webp',
    '/images/athletes/curl-halteres-alterne.webp',
  ],
  lower: ['/images/athletes/squat-barre-libre.webp'],
  'full-body': ['/images/athletes/charge-disque.webp'],
}

export const DEFAULT_SESSION_IMAGE_URL = FOCUS_IMAGE_URLS['full-body'][0]

// Toujours la même photo pour les mêmes exercices.
const pickImageUrl = (imageUrls: string[], exercises: { libraryExerciseId: string }[]): string => {
  const ids = exercises.map((exercise) => exercise.libraryExerciseId).join()
  const seed = [...ids].reduce((sum, character) => sum + character.charCodeAt(0), 0)

  return imageUrls[seed % imageUrls.length]
}

export const resolveSessionImageUrl = (
  imageUrl: string,
  exercises: { libraryExerciseId: string }[],
): string => {
  if (imageUrl && !imageUrl.startsWith(APP_IMAGES_FOLDER)) {
    return imageUrl
  }

  // Only libraryExerciseId is read, so log entries can be resolved too.
  const focus = detectSessionFocus(exercises)

  return focus ? pickImageUrl(FOCUS_IMAGE_URLS[focus], exercises) : DEFAULT_SESSION_IMAGE_URL
}
