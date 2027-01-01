import type { ReactNode } from 'react'
import { classNames } from '@shared/utils/class-names/class-names'
import './info-chip.scss'

type InfoChipProps = {
  label: string
  tone?: 'surface' | 'accent' | 'wash'
  leading?: ReactNode
}

// Simple information en pastille : rien à toucher, contrairement à un filtre.
export const InfoChip = ({ label, tone = 'surface', leading }: InfoChipProps) => (
  <span
    className={classNames(
      'info-chip',
      `info-chip--${tone}`,
      Boolean(leading) && 'info-chip--with-leading',
    )}
  >
    {leading}
    {label}
  </span>
)
