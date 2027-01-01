import i18n from '@shared/i18n/i18n'
import type { Muscle } from '@domains/seances/types/muscle'
import type { MuscleGroup } from '@domains/seances/types/muscle-group'

// Seul point d'affichage d'un nom de muscle dans ce domaine.
export const getMuscleLabel = (muscle: Muscle): string =>
  i18n.t(`volume.muscles.${muscle}`, { ns: 'progression' })

export const getMuscleGroupLabel = (muscleGroup: MuscleGroup): string =>
  i18n.t(`muscleGroups.${muscleGroup}`, { ns: 'seances' })
