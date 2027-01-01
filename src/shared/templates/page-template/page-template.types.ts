import type { ReactNode } from 'react'

export type PageTemplateProps = {
  // Reste en haut pendant que le contenu défile
  header?: ReactNode
  // Action principale, toujours à portée de pouce
  footer?: ReactNode
  children: ReactNode
}
