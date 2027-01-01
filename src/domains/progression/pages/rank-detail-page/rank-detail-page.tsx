import { Navigate, useParams } from 'react-router-dom'
import { getExerciseIllustration } from '@domains/seances/utils/get-exercise-illustration'
import { useGoBack } from '@shared/hooks/use-go-back'
import { BackHeader } from '@shared/molecules/back-header'
import { PageTemplate } from '@shared/templates/page-template'
import { AthleteBust } from '../../atoms/athlete-bust'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useProgressionRanks } from '../../hooks/use-progression-ranks'
import { RankUpOptions } from '../../organisms/rank-up-options'
import { RankSummary } from '../../organisms/rank-summary'
import { TierSteps } from '../../organisms/tier-steps'
import type { RankCategory } from '../../types/ranked-item'
import './rank-detail-page.scss'

export const RankDetailPage = () => {
  const { category, itemId } = useParams<{ category: RankCategory; itemId: string }>()
  const goBack = useGoBack(PROGRESSION_VIEW_PATHS.ranks)
  const { exercises, muscles } = useProgressionRanks()
  const items = category === 'muscles' ? muscles : exercises
  const item = items.find(({ id }) => id === itemId)

  if (!item) {
    return <Navigate to={PROGRESSION_VIEW_PATHS.ranks} replace />
  }

  const { imageUrl } = getExerciseIllustration(item.illustrationExerciseId)

  return (
    <PageTemplate header={<BackHeader title={item.name} onBack={goBack} />}>
      <div className="rank-detail-page">
        {imageUrl && (
          <div className="rank-detail-page__photo">
            <AthleteBust src={imageUrl} />
          </div>
        )}
        <RankSummary item={item} />
        <RankUpOptions item={item} />
        <TierSteps item={item} />
      </div>
    </PageTemplate>
  )
}
