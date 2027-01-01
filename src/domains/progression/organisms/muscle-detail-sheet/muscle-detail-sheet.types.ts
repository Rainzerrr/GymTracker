import type { MuscleVolume } from '../../types/volume-status'

export type MuscleDetailSheetProps = {
  volume: MuscleVolume
  onClose: () => void
}
