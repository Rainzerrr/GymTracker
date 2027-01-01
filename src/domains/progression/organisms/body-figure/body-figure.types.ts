import type { Muscle } from '@domains/seances/types/muscle'
import type { VolumeStatus } from '../../types/volume-status'

export type BodyView = 'front' | 'back'

export type BodyFigureProps = {
  view: BodyView
  statusByMuscle: Partial<Record<Muscle, VolumeStatus>>
  selectedMuscle: Muscle | null
  onSelectMuscle: (muscle: Muscle) => void
}
