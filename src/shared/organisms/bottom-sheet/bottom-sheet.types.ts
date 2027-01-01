import type { ReactNode } from 'react'

export type BottomSheetProps = {
  title: string
  subtitle?: string
  // Action en face du titre, par exemple « Supprimer »
  action?: ReactNode
  // À désactiver pour une feuille ouverte par le retour arrière lui-même
  closesOnBack?: boolean
  onClose: () => void
  children: ReactNode
}
