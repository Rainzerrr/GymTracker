import { describe, expect, it } from 'vitest'
import { createLiveSession } from './create-live-session'
import { START, aSet, program } from './live-session.fixtures'
import {
  LIVE_SESSION_MAX_AGE_MS,
  isLiveSessionStale,
  isStoredLiveSession,
  readLiveSession,
} from './live-session-storage'
import { computeDurationMinutes, isCountedToLastSet, restartIfUntouched } from './session-timing'
import type { ActiveSessionSnapshot } from '../../types/active-session-snapshot'

const MINUTE = 60_000
const fresh = createLiveSession(program, START)
const previousVersion: ActiveSessionSnapshot = {
  sessionId: 'pull',
  startedAt: START,
  progress: [2, 1, 0],
  setLogsByExercise: [[aSet(60, 10)], [aSet(20, 12)], []],
  notesByExercise: ['siège 4', '', ''],
  currentExerciseIndex: 2,
  reps: 9,
  weight: 15,
  selectedRir: '1',
  previous: null,
}

describe('isStoredLiveSession', () => {
  it('accepte les deux formats et refuse le reste', () => {
    expect(isStoredLiveSession(null)).toBe(true)
    expect(isStoredLiveSession(fresh)).toBe(true)
    expect(isStoredLiveSession(previousVersion)).toBe(true)
    expect(isStoredLiveSession({ version: 2, exercises: [] })).toBe(false)
  })
})

describe('readLiveSession', () => {
  it('reprend une séance commencée avec la version précédente', () => {
    const session = readLiveSession(previousVersion, [program])

    expect(session).toMatchObject({
      currentExerciseId: 'c',
      draft: { weight: 15, reps: 9, rir: '1' },
    })
    expect(session?.exercises[0]).toMatchObject({
      sets: [aSet(60, 10)],
      skippedSets: 1,
      note: 'siège 4',
    })
  })

  it('abandonne si le programme a disparu', () => {
    expect(readLiveSession(previousVersion, [])).toBeNull()
  })
})

describe('durée', () => {
  it('s’arrête à la dernière série quand on a oublié de terminer', () => {
    const session = { ...fresh, lastActivityAt: START + 50 * MINUTE }

    expect(computeDurationMinutes(session, START + 54 * MINUTE)).toBe(54)
    expect(computeDurationMinutes(session, START + 300 * MINUTE)).toBe(50)
  })

  it('suit le chrono, arrondi vers le bas', () => {
    const session = { ...fresh, lastActivityAt: START + 50 * MINUTE }

    expect(computeDurationMinutes(session, START + 54.9 * MINUTE)).toBe(54)
  })

  it('repart de zéro si la séance a été ouverte sans rien faire', () => {
    const later = START + 360 * MINUTE

    expect(restartIfUntouched(fresh, later).startedAt).toBe(later)
    expect(restartIfUntouched(fresh, START + 15 * MINUTE)).toBe(fresh)
  })

  it('garde le départ dès qu’une série est faite', () => {
    const [first, ...others] = fresh.exercises
    const started = { ...fresh, exercises: [{ ...first, skippedSets: 1 }, ...others] }
    const later = START + 360 * MINUTE

    expect(restartIfUntouched(started, later)).toBe(started)
    expect(isCountedToLastSet(started, later)).toBe(true)
    expect(isCountedToLastSet(started, START + 5 * MINUTE)).toBe(false)
  })

  it('considère la séance terminée après douze heures sans activité', () => {
    expect(isLiveSessionStale(fresh, START + LIVE_SESSION_MAX_AGE_MS - 1)).toBe(false)
    expect(isLiveSessionStale(fresh, START + LIVE_SESSION_MAX_AGE_MS)).toBe(true)
  })
})
