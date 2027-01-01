import { useTranslation } from 'react-i18next'
import { RankPlate } from '../../atoms/rank-plate'
import type { RankResult } from '../../utils/compute-rank'
import { getRankLabel } from '../../utils/get-rank-label'
import { getStepProgress } from '../../utils/get-step-progress'
import './strength-hero.scss'

type StrengthHeroProps = {
  overall: RankResult & { score: number }
  exerciseCount: number
}

// Le rang d'ensemble : la moyenne des muscles, pour qu'aucun ne soit laissé de côté.
export const StrengthHero = ({ overall, exerciseCount }: StrengthHeroProps) => {
  const { t } = useTranslation('progression')

  return (
    <section className="strength-hero">
      <RankPlate
        size="lg"
        tier={overall.tier}
        subLevel={overall.subLevel}
        progress={getStepProgress(overall.score)}
      />
      <h2 className="strength-hero__rank">{getRankLabel(overall.tier, overall.subLevel)}</h2>
      <p className="strength-hero__caption">{t('ranks.overall', { count: exerciseCount })}</p>
    </section>
  )
}
