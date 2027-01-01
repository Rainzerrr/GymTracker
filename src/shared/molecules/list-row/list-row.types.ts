import type { ReactNode } from 'react'
import type { IconName } from '@shared/atoms/icon'

export type ListRowProps = {
  title: string
  leading?: ReactNode
  // Simple icône à gauche, à la place d'une image
  icon?: IconName
  // Petite ligne au-dessus du titre, par exemple le jour d'une séance prévue
  overline?: string
  subtitle?: string
  meta?: ReactNode
  // Repère à droite (chevron, jauge), dans la zone cliquable
  trailing?: ReactNode
  // Boutons à droite, distincts du clic sur la ligne
  action?: ReactNode
  // `accent` pour l'élément du moment, `ghost` pour un élément secondaire ou vide
  variant?: 'surface' | 'accent' | 'ghost'
  onClick?: () => void
}
