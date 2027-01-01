import type { ProgressSeries } from '../../types/progress-series'

export type CurvePlotProps = {
  // Nom lu par les lecteurs d'écran
  label: string
  series: ProgressSeries
  // `null` au repos : seule la dernière séance est marquée
  selectedIndex: number | null
  onSelect: (index: number | null) => void
}
