import i18n from '@shared/i18n/i18n'
import { formatNumber } from '@shared/utils/number/format-number'
import type { MeasureUnit } from '../types/measure'

// « 102,5 kg », « 12 reps », « 45 s »
export const formatMeasure = (value: number, unit: MeasureUnit): string =>
  i18n.t(`units.${unit}`, { ns: 'progression', count: value, value: formatNumber(value, 1) })
