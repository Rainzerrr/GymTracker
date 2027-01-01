import { Icon } from '@shared/atoms/icon'
import { ListRow } from '@shared/molecules/list-row'
import { RankPlate } from '../../atoms/rank-plate'
import type { RankedItem } from '../../types/ranked-item'
import { formatRankUpSet, getNextRankLabel } from '../../utils/get-rank-up-copy'
import { getNextRank } from '../../utils/get-next-rank'

type RankUpRowProps = {
  item: RankedItem
  onClick: () => void
}

// Le prochain rang, et la série exacte qui le débloque.
export const RankUpRow = ({ item, onClick }: RankUpRowProps) => {
  const next = getNextRank(item.tier, item.subLevel)
  const [easiestSet] = item.rankUpSets ?? []

  if (!next || !easiestSet) {
    return null
  }

  return (
    <ListRow
      title={formatRankUpSet(easiestSet)}
      overline={item.name}
      subtitle={getNextRankLabel(next)}
      leading={<RankPlate tier={next.tier} subLevel={next.subLevel} size="sm" />}
      trailing={<Icon name="right" />}
      onClick={onClick}
    />
  )
}
