import { useTranslation } from 'react-i18next'
import { InfoChip } from '../../atoms/info-chip'
import type { RankedItem } from '../../types/ranked-item'
import { formatRankUpSet } from '../../utils/get-rank-up-copy'
import { getNextRank } from '../../utils/get-next-rank'
import { getRankLabel } from '../../utils/get-rank-label'
import './rank-up-options.scss'

type RankUpOptionsProps = { item: RankedItem }

// Plusieurs chemins vers le palier suivant : une seule de ces séries suffit.
export const RankUpOptions = ({ item }: RankUpOptionsProps) => {
  const { t } = useTranslation('progression')
  const next = getNextRank(item.tier, item.subLevel)
  const { rankUpSets = [] } = item

  if (!next || rankUpSets.length === 0) {
    return null
  }

  return (
    <section className="rank-up-options">
      <h2 className="rank-up-options__title">
        {t('ranks.options.title', { rank: getRankLabel(next.tier, next.subLevel) })}
      </h2>
      <p className="rank-up-options__hint">
        {t('ranks.options.hint', { count: rankUpSets.length })}
      </p>
      <ul className="rank-up-options__sets">
        {rankUpSets.map((set, index) => (
          <li key={`${set.weight}-${set.reps}`}>
            <InfoChip label={formatRankUpSet(set)} tone={index === 0 ? 'accent' : 'wash'} />
          </li>
        ))}
      </ul>
    </section>
  )
}
