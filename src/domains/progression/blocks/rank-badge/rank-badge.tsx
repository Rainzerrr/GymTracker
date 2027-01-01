import { useTranslation } from 'react-i18next'
import { FloatingStat } from '@shared/molecules/floating-stat'
import { RankPlate } from '../../atoms/rank-plate'
import { useProgressionRanks } from '../../hooks/use-progression-ranks'
import { formatMeasure } from '../../utils/format-measure'
import { getNextRank } from '../../utils/get-next-rank'
import { getRankLabel } from '../../utils/get-rank-label'

type RankBadgeProps = {
  exerciseId: string
}

// Rang de l'exercice et ce qui manque pour le suivant. Rien pour un exercice sans barème.
export const RankBadge = ({ exerciseId }: RankBadgeProps) => {
  const { t } = useTranslation('progression')
  const item = useProgressionRanks().exercises.find(({ id }) => id === exerciseId)

  if (!item) {
    return null
  }

  const next = getNextRank(item.tier, item.subLevel)
  const label =
    next && item.nextRankTarget
      ? t('ranks.nextIn', {
          rank: getRankLabel(next.tier, next.subLevel),
          measure: formatMeasure(
            Math.ceil(item.nextRankTarget.remaining),
            item.nextRankTarget.unit,
          ),
        })
      : t('ranks.maxed')

  return (
    <FloatingStat
      visual={<RankPlate tier={item.tier} subLevel={item.subLevel} size="sm" />}
      value={getRankLabel(item.tier, item.subLevel)}
      label={label}
    />
  )
}
