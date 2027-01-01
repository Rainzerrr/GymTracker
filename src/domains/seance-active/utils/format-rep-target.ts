import type { TFunction } from 'i18next'
import type { parseRepRange } from '@domains/seances/utils/parse-rep-range'

// « 8 à 12 visées », « 10 visées », ou « au maximum » quand le programme ne fixe pas de nombre.
export const formatRepTarget = (
  t: TFunction<'seanceActive'>,
  repRange: ReturnType<typeof parseRepRange>,
): string => {
  if (!repRange) {
    return t('target.max')
  }

  return repRange.min === repRange.max
    ? t('target.exact', { reps: repRange.max })
    : t('target.range', repRange)
}
