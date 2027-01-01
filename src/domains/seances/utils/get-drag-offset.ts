export type DragState = { from: number; to: number; offset: number; gap: number }

// La ligne tenue suit le doigt, celles qu'elle dépasse lui laissent la place.
export const getDragOffset = (drag: DragState | null, index: number) => {
  if (!drag) {
    return 0
  }

  if (index === drag.from) {
    return drag.offset
  }

  const movesUp = index > drag.from && index <= drag.to
  const movesDown = index < drag.from && index >= drag.to

  return (movesDown ? drag.gap : 0) - (movesUp ? drag.gap : 0)
}
