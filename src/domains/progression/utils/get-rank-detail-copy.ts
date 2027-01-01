import i18n from '@shared/i18n/i18n'
import type { RankMeasure, RankedItem } from '../types/ranked-item'
import { formatMeasure } from './format-measure'
import { getNextRank } from './get-next-rank'
import { getRankLabel } from './get-rank-label'

const translate = (key: string, values: object = {}): string =>
  i18n.t(key, { ns: 'progression', ...values })

const getLoadKey = ({ perHand, includesBodyweight }: RankMeasure): string => {
  if (perHand !== undefined) {
    return 'ranks.loadTwoDumbbells'
  }

  return includesBodyweight ? 'ranks.loadWithBodyweight' : 'labelledMeasure'
}

// « 1RM estimé, 104 kg ». Précise quand le total compte deux haltères ou le poids du corps.
export const getBestMeasureLabel = (measure: RankMeasure): string =>
  translate(getLoadKey(measure), {
    label: translate(`measure.${measure.unit}`),
    measure: formatMeasure(Math.round(measure.value), measure.unit),
  })

// Ce qu'il reste à faire pour le palier suivant.
export const getNextRankHint = ({ tier, subLevel, nextRankTarget }: RankedItem): string => {
  const next = getNextRank(tier, subLevel)

  if (!next || nextRankTarget === null) {
    return translate('ranks.maxed')
  }

  const rank = getRankLabel(next.tier, next.subLevel)

  return nextRankTarget
    ? translate('ranks.nextHint', {
        rank,
        measure: formatMeasure(Math.ceil(nextRankTarget.remaining), nextRankTarget.unit),
      })
    : translate('ranks.nextMuscleHint', { rank })
}
