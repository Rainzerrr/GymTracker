import type { PostureChecklistState } from '../../hooks/use-posture-checklist'
import type { HomeDay } from '../../types/home-day'

export type DayPanelProps = {
  days: HomeDay[]
  selectedIndex: number
  onSelectDay: (index: number) => void
  volume: { musclesOnTarget: number; trackedMuscleCount: number }
  onVolumeClick: () => void
  posture: PostureChecklistState
  isRestToday: boolean
}
