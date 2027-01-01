import { useBodyWeight } from '@domains/profil/hooks/use-body-weight'
import { usePlayerLevel } from '@domains/progression/hooks/use-player-level'
import { buildExercisePerformanceIndex } from '@domains/progression/utils/build-exercise-performance-index'
import { computeLiftedKilograms } from '@domains/progression/utils/compute-lifted-kilograms'
import { computeSessionXp } from '@domains/progression/utils/compute-session-xp'
import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import type { SessionSummary } from '../types/session-summary'
import { buildDuelHistory } from '../utils/duel/build-duel-history'
import { findRankUps } from '../utils/find-rank-ups'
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
    liftedKilograms: computeLiftedKilograms(exercises),
    xpGained: computeSessionXp(exercises),
    records: findSessionRecords(exercises, previousPerformances),
    rankUps: findRankUps(exercises, previousPerformances, performances, bodyWeightKg),
    duel: buildDuelHistory(sessionLog).find(({ entryId }) => entryId === entry?.id) ?? null,
    markRankUpsSeen: () => setSummary((current) => current && { ...current, hasSeenRankUps: true }),
    clearProposal: () => setSummary((current) => current && { ...current, proposal: null }),
  }
}
