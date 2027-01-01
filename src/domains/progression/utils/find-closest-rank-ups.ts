import type { RankedItem } from '../types/ranked-item'

const MAX_ITEMS = 3

// Les rangs les plus proches, par la force qu'il reste à gagner.
export const findClosestRankUps = (items: RankedItem[]): RankedItem[] =>
  items
    .filter(({ rankUpSets }) => rankUpSets && rankUpSets.length > 0)
    .sort((a, b) => (a.rankUpGap ?? Infinity) - (b.rankUpGap ?? Infinity))
    .slice(0, MAX_ITEMS)
