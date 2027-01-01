const SEPARATOR = /\s*:\s+/

// « Chin tucks : 2 × 10 » : le nom à gauche, la quantité à droite. Une étape écrite librement, sans
// deux-points, reste entière.
export const splitPostureStep = (step: string): { name: string; detail?: string } => {
  const match = SEPARATOR.exec(step)

  if (!match || match.index === 0) {
    return { name: step }
  }

  return {
    name: step.slice(0, match.index),
    detail: step.slice(match.index + match[0].length),
  }
}
