import type { ReactNode } from 'react'

export type BackHeaderProps = {
  title?: string
  // Action à droite : bouton « Enregistrer », « Modifier »…
  action?: ReactNode
  onBack: () => void
}
