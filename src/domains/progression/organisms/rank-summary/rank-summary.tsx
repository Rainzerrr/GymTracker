import { useTranslation } from 'react-i18next'
import { Panel } from '@shared/atoms/panel'
import { ProgressBar } from '@shared/atoms/progress-bar'
import { RankPlate } from '../../atoms/rank-plate'
import type { RankedItem } from '../../types/ranked-item'
import { getBestMeasureLabel, getNextRankHint } from '../../utils/get-rank-detail-copy'
import { getRankLabel } from '../../utils/get-rank-label'
import { getStepProgress } from '../../utils/get-step-progress'
import { getTierLabel } from '../../utils/get-tier-label'
import './rank-summary.scss'

type RankSummaryProps = {
  item: RankedItem
}

export const RankSummary = ({ item }: RankSummaryProps) => {
  const { t } = useTranslation('progression')
  const bestMeasure = item.bestMeasure && getBestMeasureLabel(item.bestMeasure)

  return (
    <Panel>
      <div className="rank-summary">
        <div className="rank-summary__heading">
          <div>
            <h2 className="rank-summary__rank">{getRankLabel(item.tier, item.subLevel)}</h2>
            {bestMeasure && <p className="rank-summary__best">{bestMeasure}</p>}
          </div>
          <RankPlate
            tier={item.tier}
            subLevel={item.subLevel}
            progress={getStepProgress(item.score)}
          />
        </div>
        <ProgressBar
          label={t('ranks.progressLabel', { tier: getTierLabel(item.tier) })}
          progress={item.progressPercent / 100}
          tone={item.tier}
        />
        <p className="rank-summary__hint">{getNextRankHint(item)}</p>
      </div>
    </Panel>
  )
}
