import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import { RankPlate } from '../../atoms/rank-plate'
import type { RankedItem } from '../../types/ranked-item'
import { getRankSummary } from '../../utils/get-rank-summary'
import { getStepProgress } from '../../utils/get-step-progress'

type RankRowProps = {
  item: RankedItem
  onClick: () => void
}

export const RankRow = ({ item, onClick }: RankRowProps) => (
  <ListRow
    title={item.name}
    subtitle={getRankSummary(item)}
    leading={<ExerciseThumbnail exerciseId={item.illustrationExerciseId} />}
    trailing={
      <RankPlate
        size="sm"
        tier={item.tier}
        subLevel={item.subLevel}
        progress={getStepProgress(item.score)}
      />
    }
    onClick={onClick}
  />
)
