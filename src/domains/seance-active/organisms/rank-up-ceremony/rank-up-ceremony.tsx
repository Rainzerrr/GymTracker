import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RankPlate } from '@domains/progression/atoms/rank-plate'
import { getRankLabel } from '@domains/progression/utils/get-rank-label'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { Button } from '@shared/atoms/button'
import type { RankUp } from '../../utils/find-rank-ups'
import './rank-up-ceremony.scss'

type RankUpCeremonyProps = {
  rankUps: RankUp[]
  onDone: () => void
}

// Le disque se retourne : l'ancien rang d'un côté, le nouveau de l'autre. Un rang à la fois.
export const RankUpCeremony = ({ rankUps, onDone }: RankUpCeremonyProps) => {
  const { t } = useTranslation('seanceActive')
  const [index, setIndex] = useState(0)
  const { libraryExerciseId, name, from, to } = rankUps[index]
  const isLast = index === rankUps.length - 1

  return (
    <div className="rank-up-ceremony">
      <div key={libraryExerciseId} className="rank-up-ceremony__stage">
        <p className="rank-up-ceremony__exercise">{getExerciseName(libraryExerciseId, name)}</p>
        <div className="rank-up-ceremony__coin">
          <span className="rank-up-ceremony__face">
            <RankPlate size="lg" tier={from.tier} subLevel={from.subLevel} progress={1} />
          </span>
          <span className="rank-up-ceremony__face rank-up-ceremony__face--new">
            <RankPlate size="lg" tier={to.tier} subLevel={to.subLevel} progress={1} />
          </span>
        </div>
        <h1 className="rank-up-ceremony__rank">{getRankLabel(to.tier, to.subLevel)}</h1>
        <p className="rank-up-ceremony__previous">
          {t('rankUp.previous', { rank: getRankLabel(from.tier, from.subLevel) })}
        </p>
      </div>
      <Button
        label={t('rankUp.continue')}
        variant="accent"
        size="lg"
        fullWidth
        onClick={() => (isLast ? onDone() : setIndex(index + 1))}
      />
    </div>
  )
}
