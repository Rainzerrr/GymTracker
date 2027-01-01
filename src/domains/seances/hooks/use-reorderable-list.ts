import { useLayoutEffect, useRef, useState } from 'react'

type UseReorderableListOptions<T> = {
  items: T[]
  getId: (item: T) => string
  onReorder: (nextItems: T[]) => void
}

export const useReorderableList = <T>({
  items,
  getId,
  onReorder,
}: UseReorderableListOptions<T>) => {
  const itemRefs = useRef(new Map<string, HTMLElement>())
  const dragState = useRef<{ id: string; order: T[]; grabY: number; lastY: number } | null>(null)
  const [draggingId, setDraggingId] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState(0)

  // Écart entre le doigt et la place naturelle de l'élément, qui change à chaque réordonnancement.
  const followPointer = () => {
    const drag = dragState.current
    const element = drag && itemRefs.current.get(drag.id)

    if (!drag || !element) {
      return
    }

    const shift = new DOMMatrix(getComputedStyle(element).transform).m42
    const naturalTop = element.getBoundingClientRect().top - shift
    setDragOffset(drag.lastY - drag.grabY - naturalTop)
  }

  useLayoutEffect(followPointer, [items])

  const registerItemRef = (id: string) => (element: HTMLElement | null) => {
    if (element) {
      itemRefs.current.set(id, element)
    } else {
      itemRefs.current.delete(id)
    }
  }

  const handlePointerDown = (id: string) => (event: React.PointerEvent) => {
    event.preventDefault()
    const top = itemRefs.current.get(id)?.getBoundingClientRect().top ?? event.clientY
    dragState.current = { id, order: items, grabY: event.clientY - top, lastY: event.clientY }
    setDraggingId(id)
    setDragOffset(0)

    const handlePointerMove = (moveEvent: PointerEvent) => {
      const drag = dragState.current
      if (!drag) {
        return
      }

      const deltaY = moveEvent.clientY - drag.lastY
      drag.lastY = moveEvent.clientY

      const draggedElement = itemRefs.current.get(drag.id)
      if (!draggedElement) {
        return
      }

      const draggedRect = draggedElement.getBoundingClientRect()
      const draggedCenter = draggedRect.top + draggedRect.height / 2 + deltaY

      const currentIndex = drag.order.findIndex((item) => getId(item) === drag.id)
      let targetIndex = currentIndex

      drag.order.forEach((item, index) => {
        const itemId = getId(item)
        if (itemId === drag.id) {
          return
        }

        const element = itemRefs.current.get(itemId)
        if (!element) {
          return
        }

        const rect = element.getBoundingClientRect()
        const center = rect.top + rect.height / 2

        if (index < currentIndex && draggedCenter < center) {
          targetIndex = Math.min(targetIndex, index)
        }

        if (index > currentIndex && draggedCenter > center) {
          targetIndex = Math.max(targetIndex, index)
        }
      })

      if (targetIndex !== currentIndex) {
        const nextOrder = [...drag.order]
        const [moved] = nextOrder.splice(currentIndex, 1)
        nextOrder.splice(targetIndex, 0, moved)
        drag.order = nextOrder
        onReorder(nextOrder)
      } else {
        followPointer()
      }
    }

    const handlePointerUp = () => {
      dragState.current = null
      setDraggingId(null)
      setDragOffset(0)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerUp)
      window.removeEventListener('pointercancel', handlePointerUp)
    }

    window.addEventListener('pointermove', handlePointerMove)
    window.addEventListener('pointerup', handlePointerUp)
    // Sur mobile, le système peut interrompre le geste : sans cela la ligne resterait « en l'air ».
    window.addEventListener('pointercancel', handlePointerUp)
  }

  return { draggingId, dragOffset, registerItemRef, handlePointerDown }
}
