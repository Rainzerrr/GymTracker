import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const CONTAINER_SELECTOR = '[data-scroll-container]'
const positions = new Map<string, number>()

// Une page s'ouvre en haut ; en revenant en arrière, on retrouve la liste là où on l'avait laissée.
export const ScrollRestoration = () => {
  const { key } = useLocation()
  const isGoingBack = useNavigationType() === 'POP'

  useLayoutEffect(() => {
    const top = isGoingBack ? (positions.get(key) ?? 0) : 0

    // Certains conteneurs survivent au changement de page (onglets) : on les replace tous.
    document.querySelectorAll(CONTAINER_SELECTOR).forEach((container) => container.scrollTo(0, top))

    const rememberPosition = ({ target }: Event) => {
      if (target instanceof Element && target.matches(CONTAINER_SELECTOR)) {
        positions.set(key, target.scrollTop)
      }
    }

    document.addEventListener('scroll', rememberPosition, true)

    return () => document.removeEventListener('scroll', rememberPosition, true)
  }, [key, isGoingBack])

  return null
}
