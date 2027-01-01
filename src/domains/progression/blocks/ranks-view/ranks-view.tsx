import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useProgressionRanks } from '../../hooks/use-progression-ranks'
import { EmptyNote } from '../../molecules/empty-note'
import { RankList } from '../../organisms/rank-list'
import { TierCounts } from '../../organisms/tier-counts'
import { countByTier } from '../../utils/count-by-tier'

export const RanksView = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('progression')
  const { exercises } = useProgressionRanks()

  if (exercises.length === 0) {
    return <EmptyNote icon="medal" text={t('ranks.empty')} />
  }

  return (
    <>
      <TierCounts counts={countByTier(exercises)} />
      <RankList
        items={exercises}
        onSelect={(id) => navigate(`${PROGRESSION_VIEW_PATHS.ranks}/exercises/${id}`)}
      />
    </>
  )
}
