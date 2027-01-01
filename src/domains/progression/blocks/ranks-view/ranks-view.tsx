import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { SectionLabel } from '@shared/atoms/section-label'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useProgressionRanks } from '../../hooks/use-progression-ranks'
import { EmptyNote } from '../../molecules/empty-note'
import { RankList } from '../../organisms/rank-list'
import { ClosestRankUps } from '../../organisms/closest-rank-ups'
import { StrengthHero } from '../../organisms/strength-hero'

export const RanksView = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('progression')
  const { exercises, overall } = useProgressionRanks()

  const openRank = (id: string) => navigate(`${PROGRESSION_VIEW_PATHS.ranks}/exercises/${id}`)

  if (!overall) {
    return <EmptyNote icon="medal" text={t('ranks.empty')} />
  }

  return (
    <>
      <StrengthHero overall={overall} exerciseCount={exercises.length} />
      <ClosestRankUps items={exercises} onSelect={openRank} />
      <SectionLabel label={t('ranks.all')} />
      <RankList items={exercises} onSelect={openRank} />
    </>
  )
}
