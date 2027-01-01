import type { PickerOption } from '@shared/molecules/option-picker'
import { REST_CHOICES_SECONDS } from '../data/rest-options'
import { formatRestSeconds } from './format-exercise-target'

// Un repos enregistré hors de la liste (« 90-120s ») reste proposé, à sa place.
export const buildRestOptions = (currentSeconds: number): PickerOption[] =>
  [...new Set([...REST_CHOICES_SECONDS, currentSeconds])]
    .sort((a, b) => a - b)
    .map((seconds) => ({ value: seconds, label: formatRestSeconds(seconds) }))
