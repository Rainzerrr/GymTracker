import type { ReactNode } from 'react'
import './panel.scss'

type PanelProps = {
  // `glass` laisse deviner la photo derrière, `solid` pour une carte blanche.
  variant?: 'glass' | 'solid'
  children: ReactNode
}

export const Panel = ({ variant = 'glass', children }: PanelProps) => (
  <div className={`panel panel--${variant}`}>{children}</div>
)
