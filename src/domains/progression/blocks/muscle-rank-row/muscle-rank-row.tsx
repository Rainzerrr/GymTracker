import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { Muscle } from '@domains/seances/types/muscle'
import { MUSCLE_RANK_GROUPS } from '../../data/muscle-rank-groups'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useProgressionRanks } from '../../hooks/use-progression-ranks'
import { RankRow } from '../../molecules/rank-row'

type MuscleRankRowProps = {
  muscle: Muscle
}

// Rang du groupe auquel appartient le muscle. Rien tant qu'aucun de ses exercices n'est classé.
export const MuscleRankRow = ({ muscle }: MuscleRankRowProps) => {
  const navigate = useNavigate()
  const { t } = useTranslation('progression')
  const group = MUSCLE_RANK_GROUPS[muscle]
  const item = useProgressionRanks().muscles.find(({ id }) => id === group)

  if (!item) {
    return null
  }

  return (
    <RankRow
      item={{ ...item, name: t('ranks.ofMuscle', { name: item.name }) }}
      onClick={() => navigate(`${PROGRESSION_VIEW_PATHS.ranks}/muscles/${group}`)}
    />
  )
}
