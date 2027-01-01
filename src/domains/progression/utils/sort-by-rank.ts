import { TIERS } from '../types/tier'
import type { RankedItem } from '../types/ranked-item'

const byRank = (a: RankedItem, b: RankedItem): number =>
  TIERS.indexOf(b.tier) - TIERS.indexOf(a.tier) ||
  b.progressPercent - a.progressPercent ||
  a.name.localeCompare(b.name)

export const sortByRank = (items: RankedItem[]): RankedItem[] => [...items].sort(byRank)
