import type { Muscle } from '@domains/seances/types/muscle'
import type { MuscleGroup } from '@domains/seances/types/muscle-group'

// Les rangs se calculent par grand groupe, celui où la bibliothèque classe les exercices du muscle.
export const MUSCLE_RANK_GROUPS: Record<Muscle, MuscleGroup> = {
  pectoraux: 'pectoraux',
  delto_anterieur: 'epaules',
  delto_lateral: 'epaules',
  delto_posterieur: 'epaules',
  trapezes: 'epaules',
  dorsaux: 'dos',
  haut_dos: 'dos',
  lombaires: 'dos',
  biceps: 'bras',
  triceps: 'bras',
  avant_bras: 'bras',
  abdos: 'abdos',
  obliques: 'abdos',
  quadriceps: 'quadriceps',
  adducteurs: 'quadriceps',
  ischios: 'ischios',
  fessiers: 'ischios',
  mollets: 'ischios',
}
