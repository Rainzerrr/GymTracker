import type { MuscleVolume } from '../types/volume-status'

// Part de l'objectif atteinte ; elle dépasse 1 quand l'objectif est franchi.
export const getVolumeProgress = ({ effectiveSets, targetSets }: MuscleVolume): number =>
  targetSets > 0 ? effectiveSets / targetSets : 0

// Le plus avancé en premier. À égalité, l'ordre des régions du corps est conservé.
export const sortByVolumeProgress = (volumes: MuscleVolume[]): MuscleVolume[] =>
  [...volumes].sort((a, b) => getVolumeProgress(b) - getVolumeProgress(a))
