import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { Muscle } from '@domains/seances/types/muscle'
import { FilterPill } from '@shared/atoms/filter-pill'
import { VolumeScale } from '../../atoms/volume-scale'
import type { MuscleVolume } from '../../types/volume-status'
import { BodyFigure } from '../body-figure'
import type { BodyView } from '../body-figure'
import './volume-overview.scss'

const BODY_VIEWS: BodyView[] = ['front', 'back']

type VolumeOverviewProps = {
  volumes: MuscleVolume[]
  onTargetCount: number
  trackedCount: number
  selectedMuscle: Muscle | null
  onSelectMuscle: (muscle: Muscle) => void
}

export const VolumeOverview = ({
  volumes,
  onTargetCount,
  trackedCount,
  selectedMuscle,
  onSelectMuscle,
}: VolumeOverviewProps) => {
  const { t } = useTranslation('progression')
  const [bodyView, setBodyView] = useState<BodyView>('front')
  const statusByMuscle = Object.fromEntries(volumes.map(({ muscle, status }) => [muscle, status]))

  return (
    <section className="volume-overview">
      <p className="volume-overview__score">
        <span className="volume-overview__count">{onTargetCount}</span>
        <span className="volume-overview__total">/{trackedCount}</span>
        <span className="volume-overview__caption">
          {t('volume.onTarget', { count: onTargetCount })}
        </span>
      </p>
      <BodyFigure
        view={bodyView}
        statusByMuscle={statusByMuscle}
        selectedMuscle={selectedMuscle}
        onSelectMuscle={onSelectMuscle}
      />
      <div className="volume-overview__sides">
        {BODY_VIEWS.map((view) => (
          <FilterPill
            key={view}
            label={t(`volume.sides.${view}`)}
            active={view === bodyView}
            onClick={() => setBodyView(view)}
          />
        ))}
        <div className="volume-overview__scale">
          <VolumeScale />
        </div>
      </div>
    </section>
  )
}
