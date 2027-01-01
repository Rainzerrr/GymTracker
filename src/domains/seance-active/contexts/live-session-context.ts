import { createContext, useContext } from 'react'
import type { SetDraft, LiveSession, SetPosition } from '../types/live-session'

// Feuille ouverte par-dessus la séance
export type LiveSheet =
  | { kind: 'options' }
  | { kind: 'finish' }
  // Série suivante, préparée pendant le repos
  | { kind: 'draft' }
  | { kind: 'set'; position: SetPosition }
  | { kind: 'replace'; exerciseId: string }
  | { kind: 'note'; exerciseId: string }
  // Sans exercice à remplacer, on en ajoute un
  | { kind: 'search'; exerciseId: string | null }

export type LiveSessionContextValue = {
  session: LiveSession
  apply: (change: (current: LiveSession) => LiveSession) => void
  validate: () => void
  updateDraft: (patch: Partial<SetDraft>) => void
  complete: (endedAt: number) => void
  discard: () => void
  openSheet: (sheet: LiveSheet) => void
  closeSheet: () => void
  openOutline: () => void
}

export const LiveSessionContext = createContext<LiveSessionContextValue | null>(null)

export const useLiveSessionContext = (): LiveSessionContextValue => {
  const context = useContext(LiveSessionContext)

  if (!context) {
    throw new Error('useLiveSessionContext doit être utilisé dans une séance en cours')
  }

  return context
}
