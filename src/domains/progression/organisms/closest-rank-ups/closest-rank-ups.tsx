import { useTranslation } from 'react-i18next'
import { SectionLabel } from '@shared/atoms/section-label'
import { RankUpRow } from '../../molecules/rank-up-row'
import type { RankedItem } from '../../types/ranked-item'
import { findClosestRankUps } from '../../utils/find-closest-rank-ups'
import './closest-rank-ups.scss'

type ClosestRankUpsProps = {
  items: RankedItem[]
  onSelect: (id: string) => void
}

export const ClosestRankUps = ({ items, onSelect }: ClosestRankUpsProps) => {
  const { t } = useTranslation('progression')
  const closest = findClosestRankUps(items)

  if (closest.length === 0) {
    return null
  }

  return (
    <section className="closest-rank-ups">
      <SectionLabel label={t('ranks.withinReach')} />
      {closest.map((item) => (
        <RankUpRow key={item.id} item={item} onClick={() => onSelect(item.id)} />
      ))}
    </section>
  )
}
