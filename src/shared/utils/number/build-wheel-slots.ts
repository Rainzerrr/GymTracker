const OFFSETS = [-2, -1, 0, 1, 2]

// Deux choix de chaque côté de la sélection ; `null` quand on sort de la liste.
export const buildWheelSlots = <Item>(items: Item[], selectedIndex: number): (Item | null)[] =>
  OFFSETS.map((offset) => items[selectedIndex + offset] ?? null)
