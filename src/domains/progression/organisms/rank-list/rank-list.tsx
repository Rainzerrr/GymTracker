import { RankRow } from '../../molecules/rank-row'
import type { RankedItem } from '../../types/ranked-item'
import './rank-list.scss'

type RankListProps = {
  items: RankedItem[]
  onSelect: (id: string) => void
}

export const RankList = ({ items, onSelect }: RankListProps) => (
  <ul className="rank-list">
    {items.map((item) => (
      <li key={item.id}>
        <RankRow item={item} onClick={() => onSelect(item.id)} />
      </li>
    ))}
  </ul>
)
