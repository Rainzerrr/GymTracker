import { useRef } from 'react'
import type { PointerEvent } from 'react'

const STEP_WIDTH_PX = 44

// Glissement horizontal converti en crans : vers la gauche pour augmenter, comme une molette.
export const useSwipeSteps = (onStep: (direction: 1 | -1) => void) => {
  const anchorX = useRef<number | null>(null)
  const hasSwiped = useRef(false)

  const release = () => {
    anchorX.current = null
  }

  return {
    onPointerDown: (event: PointerEvent) => {
      anchorX.current = event.clientX
      hasSwiped.current = false
    },
    onPointerMove: (event: PointerEvent) => {
      if (anchorX.current === null) {
        return
      }

      const distance = event.clientX - anchorX.current

      if (Math.abs(distance) >= STEP_WIDTH_PX) {
        anchorX.current = event.clientX
        hasSwiped.current = true
        onStep(distance < 0 ? 1 : -1)
      }
    },
    onPointerUp: release,
    onPointerCancel: release,
    onPointerLeave: release,
    // Un glissement qui finit sur une valeur ne doit pas aussi la sélectionner.
    onClickCapture: (event: { stopPropagation: () => void; preventDefault: () => void }) => {
      if (hasSwiped.current) {
        event.stopPropagation()
        event.preventDefault()
        hasSwiped.current = false
      }
    },
  }
}
