// Page ou feuille : on cherche l'ancêtre qui défile réellement, pas un attribut que tous n'ont pas.
export const findScrollContainer = (element: Element): Element | null => {
  const parent = element.parentElement

  if (!parent) {
    return null
  }

  const { overflowY } = getComputedStyle(parent)
  const isScrollable = overflowY === 'auto' || overflowY === 'scroll'

  return isScrollable ? parent : findScrollContainer(parent)
}
