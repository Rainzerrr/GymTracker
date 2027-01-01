import { useTranslation } from 'react-i18next'
import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import type { ProgressionView } from '../types/progression-view'
import { buildExercisePerformanceIndex } from '../utils/build-exercise-performance-index'

// Ce que couvre la vue : tout l'historique, ou seulement la semaine.
export const useProgressionSubtitle = (view: ProgressionView): string => {
  const { t } = useTranslation('progression')
  const { sessionLog } = useSessionLog()
  const counts: Partial<Record<ProgressionView, number>> = {
    sessions: sessionLog.length,
    curves: buildExercisePerformanceIndex(sessionLog).size,
  }

  return t(`subtitles.${view}`, { count: counts[view] })
}
