import type { SessionDraft } from '../types/workout-session'

const KEY_PREFIX = 'seances/draft/'

// Le brouillon en cours ne vit que le temps de l'onglet : il passe d'un écran à l'autre pendant
// l'ajout d'un exercice et survit à un rechargement, sans entrer dans les données de l'app.
export const readSessionDraft = (sessionId: string): SessionDraft | null => {
  try {
    const stored = window.sessionStorage.getItem(KEY_PREFIX + sessionId)

    return stored === null ? null : (JSON.parse(stored) as SessionDraft)
  } catch {
    return null
  }
}

export const writeSessionDraft = (sessionId: string, draft: SessionDraft | null) => {
  try {
    if (draft === null) {
      window.sessionStorage.removeItem(KEY_PREFIX + sessionId)
    } else {
      window.sessionStorage.setItem(KEY_PREFIX + sessionId, JSON.stringify(draft))
    }
  } catch {
    // Stockage indisponible (navigation privée) : on garde seulement le brouillon à l'écran.
  }
}
