import type { ReactNode } from 'react'
import { classNames } from '@shared/utils/class-names/class-names'
import './sortable-item.scss'

type SortableItemProps = {
  itemRef: (element: HTMLLIElement | null) => void
  offset: number
  isDragged: boolean
  isReordering: boolean
  children: ReactNode
}

export const SortableItem = ({
  itemRef,
  offset,
  isDragged,
  isReordering,
  children,
}: SortableItemProps) => {
  const className = classNames(
    'sortable-item',
    isDragged && 'sortable-item--dragged',
    isReordering && !isDragged && 'sortable-item--shifting',
  )
  const style = offset === 0 ? undefined : { transform: `translateY(${offset}px)` }

  return (
    <li ref={itemRef} className={className} style={style}>
      {children}
    </li>
  )
}
