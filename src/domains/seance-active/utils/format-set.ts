import type { TFunction } from 'i18next'
import { formatNumber } from '@shared/utils/number/format-number'
import type { SetLogEntry } from '../types/set-log-entry'

type SetValues = Pick<SetLogEntry, 'weight' | 'reps'>

// « 60 × 9 », ou « 12 reps » au poids du corps.
export const formatSet = (t: TFunction<'seanceActive'>, { weight, reps }: SetValues): string =>
  weight > 0 ? `${formatNumber(weight)} × ${reps}` : t('set.reps', { count: reps })

export const formatRir = (t: TFunction<'seanceActive'>, rir: SetLogEntry['rir']): string | null => {
  if (rir === null) {
    return null
  }

  return rir === 'echec' ? t('rir.failure') : t('rir.value', { value: rir })
}
