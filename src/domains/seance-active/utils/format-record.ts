import type { TFunction } from 'i18next'
import { formatNumber } from '@shared/utils/number/format-number'
import type { SessionRecord } from './session-records'

// Au poids du corps, le record se compte en répétitions.
export const formatRecord = (
  t: TFunction<'seanceActive'>,
  { isBodyweight, value }: SessionRecord,
): { value: string; label: string } => ({
  value: isBodyweight
    ? formatNumber(value, 1)
    : t('recap.kilograms', { value: formatNumber(value, 1) }),
  label: t(isBodyweight ? 'recap.bestReps' : 'recap.e1rm'),
})
