import { useRef } from 'react'
import type { PointerEvent } from 'react'

const CLOSE_DISTANCE_PX = 90

// La feuille suit le doigt vers le bas ; relâchée assez bas, elle se ferme, sinon elle remonte.
export const useDragToClose = (onClose: () => void) => {
  const panelRef = useRef<HTMLDialogElement>(null)
  const startY = useRef<number | null>(null)

  const moveTo = (distance: number) => {
    if (panelRef.current) {
      panelRef.current.style.translate = `0 ${distance}px`
    }
  }

  const release = (event: PointerEvent) => {
    if (startY.current === null) {
      return
    }

    const distance = event.clientY - startY.current
    startY.current = null
    moveTo(0)

    if (distance > CLOSE_DISTANCE_PX) {
      onClose()
    }
  }

  const dragHandlers = {
    onPointerDown: (event: PointerEvent) => {
      startY.current = event.clientY
    },
    onPointerMove: (event: PointerEvent) => {
      if (startY.current !== null) {
        moveTo(Math.max(0, event.clientY - startY.current))
      }
    },
    onPointerUp: release,
    onPointerCancel: release,
  }

  return { panelRef, dragHandlers }
}
