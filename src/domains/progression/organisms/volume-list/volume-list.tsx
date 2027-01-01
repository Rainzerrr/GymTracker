import type { Muscle } from '@domains/seances/types/muscle'
import { VolumeRow } from '../../molecules/volume-row'
import type { MuscleVolume } from '../../types/volume-status'
import './volume-list.scss'

type VolumeListProps = {
  volumes: MuscleVolume[]
  onSelectMuscle: (muscle: Muscle) => void
}

export const VolumeList = ({ volumes, onSelectMuscle }: VolumeListProps) => (
  <ul className="volume-list">
    {volumes.map((volume) => (
      <li key={volume.muscle}>
        <VolumeRow volume={volume} onClick={() => onSelectMuscle(volume.muscle)} />
      </li>
    ))}
  </ul>
)
