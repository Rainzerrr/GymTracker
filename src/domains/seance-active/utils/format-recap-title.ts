import type { TFunction } from 'i18next'
import type { Duel } from '../types/duel'

export const formatRecapTitle = (
  t: TFunction<'seanceActive'>,
  recordCount: number,
  rankUpCount: number,
  duel: Duel | null,
): string => {
  if (recordCount > 0) {
    return t('recap.title.record', { count: recordCount })
  }

  if (rankUpCount > 0) {
    return t('recap.title.tierUp')
  }

  return t(duel?.result === 'won' ? 'recap.title.duelWon' : 'recap.title.default')
}
