import i18n from '@shared/i18n/i18n'
import type { MuscleGroup } from '../types/muscle-group'

export const getMuscleLabel = (muscleGroup: MuscleGroup): string =>
  i18n.t(`muscleGroups.${muscleGroup}`, { ns: 'seances' })
