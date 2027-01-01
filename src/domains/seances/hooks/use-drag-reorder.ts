import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import { getDropIndex } from '../utils/get-drop-index'

const SCROLL_EDGE_PX = 72
const SCROLL_SPEED_PX = 9

type DragOrigin = {
  index: number
  to: number
  startY: number
  pointerY: number
  startScroll: number
  centers: number[]
  container: Element | null
}

type DragState = { from: number; to: number; offset: number; gap: number }

// Espace entre deux lignes voisines (le plus petit : un superset ajoute son propre cadre).
const getSpacing = (rects: DOMRect[]) =>
  rects.slice(1).reduce((min, rect, i) => Math.min(min, rect.top - rects[i].bottom), 16)

type UseDragReorderOptions = {
  onMove: (from: number, to: number) => void
  onStep: (index: number, direction: -1 | 1) => void
}

// Glisser-déposer au doigt : seule la poignée capte le geste, le reste de la ligne laisse défiler
// la page. Les voisins s'écartent à l'écran, la liste n'est réordonnée qu'au relâcher.
export const useDragReorder = ({ onMove, onStep }: UseDragReorderOptions) => {
  const elements = useRef(new Map<number, HTMLElement>())
  const origin = useRef<DragOrigin | null>(null)
  const frame = useRef(0)
  const [drag, setDrag] = useState<DragState | null>(null)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  const update = () => {
    const current = origin.current

    if (!current) {
      return
    }

    const scrolled = (current.container?.scrollTop ?? 0) - current.startScroll
    const offset = current.pointerY - current.startY + scrolled
    const center = current.centers[current.index] + offset
    current.to = getDropIndex(current.centers, current.index, center)

    setDrag((previous) => previous && { ...previous, to: current.to, offset })
  }

  // Près d'un bord, la page défile toute seule pour atteindre le reste de la liste.
  const autoScroll = () => {
    const current = origin.current

    if (!current) {
      return
    }

    const bounds = current.container?.getBoundingClientRect()

    if (bounds && current.pointerY < bounds.top + SCROLL_EDGE_PX) {
      current.container?.scrollBy(0, -SCROLL_SPEED_PX)
      update()
    } else if (bounds && current.pointerY > bounds.bottom - SCROLL_EDGE_PX) {
      current.container?.scrollBy(0, SCROLL_SPEED_PX)
      update()
    }

    frame.current = requestAnimationFrame(autoScroll)
  }

  const start = (index: number, event: PointerEvent<HTMLElement>) => {
    if (origin.current) {
      return
    }

    const rects = [...elements.current.entries()]
      .sort(([a], [b]) => a - b)
      .map(([, element]) => element.getBoundingClientRect())
    const container = event.currentTarget.closest('[data-scroll-container]')

    event.currentTarget.setPointerCapture(event.pointerId)
    origin.current = {
      index,
      to: index,
      startY: event.clientY,
      pointerY: event.clientY,
      startScroll: container?.scrollTop ?? 0,
      centers: rects.map((rect) => rect.top + rect.height / 2),
      container,
    }
    setDrag({ from: index, to: index, offset: 0, gap: rects[index].height + getSpacing(rects) })
    frame.current = requestAnimationFrame(autoScroll)
  }

  const finish = (isCancelled: boolean) => {
    cancelAnimationFrame(frame.current)

    const current = origin.current
    origin.current = null
    setDrag(null)

    if (!isCancelled && current && current.to !== current.index) {
      onMove(current.index, current.to)
    }
  }

  const getOffset = (index: number) => {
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

  const getItemProps = (index: number) => ({
    itemRef: (element: HTMLLIElement | null) => {
      if (element) {
        elements.current.set(index, element)
      } else {
        elements.current.delete(index)
      }
    },
    offset: getOffset(index),
    isDragged: drag?.from === index,
    isReordering: drag !== null,
  })

  const getHandleProps = (index: number) => ({
    onPointerDown: (event: PointerEvent<HTMLElement>) => start(index, event),
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      if (origin.current) {
        origin.current.pointerY = event.clientY
        update()
      }
    },
    onPointerUp: () => finish(false),
    onPointerCancel: () => finish(true),
    onKeyDown: (event: KeyboardEvent<HTMLElement>) => {
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        event.preventDefault()
        onStep(index, event.key === 'ArrowUp' ? -1 : 1)
      }
    },
  })

  return { getItemProps, getHandleProps }
}
