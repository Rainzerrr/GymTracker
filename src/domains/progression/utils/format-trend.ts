import i18n from '@shared/i18n/i18n'
import type { MeasureUnit } from '../types/measure'
import type { ProgressTrend } from './compute-progress-trend'
import { formatMeasure } from './format-measure'

// « +5 kg en 10 sem. », « -2 reps en 3 jours », « Stable depuis 4 sem. »
export const formatTrend = (
  { delta, span, spanUnit }: ProgressTrend,
  unit: MeasureUnit,
): string => {
  const translate = (key: string, values: object) => i18n.t(key, { ns: 'progression', ...values })
  const duration = translate(`curves.span.${spanUnit}`, { count: span })

  if (delta === 0) {
    return translate('curves.steady', { duration })
  }

  const sign = delta > 0 ? '+' : ''

  return translate('curves.trend', { change: `${sign}${formatMeasure(delta, unit)}`, duration })
}
