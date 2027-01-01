import { useState } from 'react'
import type { Muscle } from '@domains/seances/types/muscle'
import { useVolumeDistribution } from '../../hooks/use-volume-distribution'
import { MuscleDetailSheet } from '../../organisms/muscle-detail-sheet'
import { VolumeList } from '../../organisms/volume-list'
import { VolumeOverview } from '../../organisms/volume-overview'
import { sortByVolumeProgress } from '../../utils/sort-by-volume-progress'

export const VolumeView = () => {
  const { muscleVolumes, musclesOnTarget, trackedMuscleCount } = useVolumeDistribution()
  const [selectedMuscle, setSelectedMuscle] = useState<Muscle | null>(null)
  const selectedVolume = muscleVolumes.find(({ muscle }) => muscle === selectedMuscle)

  return (
    <>
      <VolumeOverview
        volumes={muscleVolumes}
        onTargetCount={musclesOnTarget}
        trackedCount={trackedMuscleCount}
        selectedMuscle={selectedMuscle}
        onSelectMuscle={setSelectedMuscle}
      />
      <VolumeList
        volumes={sortByVolumeProgress(muscleVolumes)}
        onSelectMuscle={setSelectedMuscle}
      />
      {selectedVolume && (
        <MuscleDetailSheet volume={selectedVolume} onClose={() => setSelectedMuscle(null)} />
      )}
    </>
  )
}
