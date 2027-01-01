import { useTranslation } from 'react-i18next'
import { useBodyWeight } from '@domains/profil/hooks/use-body-weight'
import { RankPlate } from '@domains/progression/atoms/rank-plate'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseHistory } from '../../hooks/use-exercise-history'
import { findRankUpInReach } from '../../utils/find-rank-up-in-reach'
import { getCurrentExercise } from '../../utils/live-session/live-exercise'
import './rank-up-hint.scss'

// Quand un rang se joue sur cette série, on le dit avant, pas après.
export const RankUpHint = () => {
  const { t } = useTranslation('seanceActive')
  const { session } = useLiveSessionContext()
  const { bodyWeightKg } = useBodyWeight()
  const { performanceIndex } = useExerciseHistory()
  const { libraryExerciseId, sets } = getCurrentExercise(session)
  const points = performanceIndex.get(libraryExerciseId)?.points ?? []
  const rankUp = findRankUpInReach({
    exerciseId: libraryExerciseId,
    sets: [...points.map(({ bestSet }) => bestSet), ...sets],
    draft: session.draft,
    bodyWeightKg,
  })

  if (!rankUp) {
    return null
  }

  return (
    <span className="rank-up-hint">
      <RankPlate tier={rankUp.tier} subLevel={rankUp.subLevel} size="xs" />
      {t('duel.rankUp', { rank: rankUp.label, count: rankUp.reps })}
    </span>
  )
}
