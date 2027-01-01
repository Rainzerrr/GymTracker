import type { KeyboardEvent, PointerEvent } from 'react'
import type { CurvePoint } from '../utils/build-curve-geometry'
import { findNearestPoint } from '../utils/build-curve-geometry'

const KEY_STEPS: Record<string, number> = {
  ArrowLeft: -1,
  ArrowDown: -1,
  ArrowRight: 1,
  ArrowUp: 1,
}

const getNearest = (points: CurvePoint[], { clientX, currentTarget }: PointerEvent): number => {
  const { left, width } = currentTarget.getBoundingClientRect()

  return findNearestPoint(points, ((clientX - left) / width) * 100)
}

// Le doigt n'a pas à viser : toucher ou glisser choisit la séance la plus proche. Toucher de
// nouveau la séance choisie revient à la courbe seule.
export const useCurveSelection = (
  points: CurvePoint[],
  selectedIndex: number | null,
  onSelect: (index: number | null) => void,
) => {
  const onPointerDown = (event: PointerEvent) => {
    const nearest = getNearest(points, event)
    onSelect(nearest === selectedIndex ? null : nearest)
  }

  const onPointerMove = (event: PointerEvent) => {
    const nearest = event.buttons > 0 ? getNearest(points, event) : selectedIndex

    if (nearest !== selectedIndex && selectedIndex !== null) {
      onSelect(nearest)
    }
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const step = KEY_STEPS[event.key]
    const next = (selectedIndex ?? points.length - 1) + (step ?? 0)

    if (step && points[next]) {
      event.preventDefault()
      onSelect(next)
    }
  }

  return { onPointerDown, onPointerMove, onKeyDown }
}
