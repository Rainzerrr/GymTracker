import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { ProgressRing } from '@shared/atoms/progress-ring'
import { ListRow } from '@shared/molecules/list-row'
import type { RankedItem } from '../../types/ranked-item'
import { getRankSummary } from '../../utils/get-rank-summary'
import { getSubLevelRoman } from '../../utils/get-sub-level-roman'
import './rank-row.scss'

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
      <span className="rank-row__ring">
        <ProgressRing progress={item.progressPercent / 100} tone={item.tier}>
          {getSubLevelRoman(item.subLevel)}
        </ProgressRing>
      </span>
    }
    onClick={onClick}
  />
)
