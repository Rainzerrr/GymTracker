import type { ReactNode } from 'react'

export type SettingRowProps = {
  title: string
  subtitle?: string
  // Réglage à droite : interrupteur, compteur…
  control?: ReactNode
  // `label` rend toute la ligne cliquable, pas seulement l'interrupteur
  element?: 'div' | 'label'
  // Ligne qui ouvre le détail d'un réglage
  onOpen?: () => void
}
