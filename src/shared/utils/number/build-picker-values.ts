const OFFSETS = [-2, -1, 0, 1, 2]

const clean = (value: number) => Math.round(value * 100) / 100

// Deux crans de chaque côté de la valeur ; `null` quand on sortirait des bornes.
export const buildPickerValues = (
  value: number,
  step: number,
  min: number,
  max: number,
): (number | null)[] =>
  OFFSETS.map((offset) => clean(value + offset * step)).map((candidate) =>
    candidate < min || candidate > max ? null : candidate,
  )
