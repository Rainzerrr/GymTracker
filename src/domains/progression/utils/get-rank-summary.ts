import i18n from '@shared/i18n/i18n'
import type { RankedItem } from '../types/ranked-item'
import { formatMeasure } from './format-measure'
import { getNextRank } from './get-next-rank'
import { getRankLabel } from './get-rank-label'

// « Or I, encore 6 kg ». Le rang d'un muscle est une moyenne : rien à chiffrer.
export const getRankSummary = ({
  tier,
  subLevel,
  nextRankTarget,
}: Pick<RankedItem, 'tier' | 'subLevel' | 'nextRankTarget'>): string => {
  const rank = getRankLabel(tier, subLevel)

  if (nextRankTarget) {
    const measure = formatMeasure(Math.ceil(nextRankTarget.remaining), nextRankTarget.unit)

    return i18n.t('ranks.remaining', { ns: 'progression', rank, measure })
  }

  return getNextRank(tier, subLevel) ? rank : i18n.t('ranks.top', { ns: 'progression', rank })
}
