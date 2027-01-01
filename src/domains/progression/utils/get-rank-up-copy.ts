import i18n from '@shared/i18n/i18n'
import { formatNumber } from '@shared/utils/number/format-number'
import type { RankUpSet } from '../types/ranked-item'
import type { Tier, TierSubLevel } from '../types/tier'
import { formatMeasure } from './format-measure'
import { getRankLabel } from './get-rank-label'

// « 82,5 × 8 », ou « 13 reps » sans charge.
export const formatRankUpSet = ({ weight, reps }: RankUpSet): string =>
  weight > 0 ? `${formatNumber(weight, 2)} × ${reps}` : formatMeasure(reps, 'reps')

// « et tu passes Or I »
export const getNextRankLabel = ({
  tier,
  subLevel,
}: {
  tier: Tier
  subLevel: TierSubLevel
}): string => i18n.t('ranks.unlocks', { ns: 'progression', rank: getRankLabel(tier, subLevel) })
