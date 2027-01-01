import { useBodyWeight } from '@domains/profil/hooks/use-body-weight'
import { usePlayerLevel } from '@domains/progression/hooks/use-player-level'
import { buildExercisePerformanceIndex } from '@domains/progression/utils/build-exercise-performance-index'
import { computeSessionXp } from '@domains/progression/utils/compute-session-xp'
import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import type { SessionSummary } from '../types/session-summary'
import { findTierUps } from '../utils/find-tier-ups'
import { findSessionRecords } from '../utils/session-records'
import { useSessionLog } from './use-session-log'
import { useSessionStreak } from './use-session-streak'

// Ce que la dernière séance a apporté, comparé à tout ce qui la précède.
export const useSessionRecap = () => {
  const [summary, setSummary] = useLocalStorageState<SessionSummary | null>(
    'seance-active/last-summary',
    null,
  )
  const { sessionLog } = useSessionLog()
  const { bodyWeightKg } = useBodyWeight()
  const { level } = usePlayerLevel()
  const streakSessions = useSessionStreak()

  const entry = sessionLog.find(({ completedAt }) => completedAt === summary?.completedAt)
  const exercises = entry?.exercises ?? []
  const previousPerformances = buildExercisePerformanceIndex(
    sessionLog.filter((session) => session.id !== entry?.id),
  )
  const performances = buildExercisePerformanceIndex(sessionLog)

  return {
    summary,
    level,
    streakSessions,
    setCount: exercises.reduce((total, { sets }) => total + sets.length, 0),
    xpGained: computeSessionXp(exercises),
    records: findSessionRecords(exercises, previousPerformances),
    tierUps: findTierUps(exercises, previousPerformances, performances, bodyWeightKg),
    clearProposal: () => setSummary((current) => current && { ...current, proposal: null }),
  }
}
