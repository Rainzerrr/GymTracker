import type { KeyboardEvent, PointerEvent } from 'react'
import { Icon } from '@shared/atoms/icon'
import './drag-handle.scss'

export type DragHandleProps = {
  label: string
  onPointerDown: (event: PointerEvent<HTMLElement>) => void
  onPointerMove: (event: PointerEvent<HTMLElement>) => void
  onPointerUp: () => void
  onPointerCancel: () => void
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void
}

export const DragHandle = ({ label, ...handlers }: DragHandleProps) => (
  <button type="button" className="drag-handle" aria-label={label} {...handlers}>
    <Icon name="grip" />
  </button>
)
