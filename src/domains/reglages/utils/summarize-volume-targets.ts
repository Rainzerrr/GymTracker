import type { Muscle } from '@domains/seances/types/muscle'

const LARGE_MUSCLES: Muscle[] = ['pectoraux', 'dorsaux', 'quadriceps']

type VolumeTargetsSummary =
  { kind: 'large'; sets: number } | { kind: 'range'; min: number; max: number }

// Un seul chiffre tant que les gros muscles partagent le même objectif, sinon l'étendue.
export const summarizeVolumeTargets = (targets: Record<Muscle, number>): VolumeTargetsSummary => {
  const [sets, ...others] = LARGE_MUSCLES.map((muscle) => targets[muscle])

  if (others.every((other) => other === sets)) {
    return { kind: 'large', sets }
  }

  const allTargets = Object.values(targets)

  return { kind: 'range', min: Math.min(...allTargets), max: Math.max(...allTargets) }
}
