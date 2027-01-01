import { describe, expect, it } from 'vitest'
import type { HomeDay } from '../types/home-day'
import { summarizeDaySession } from './summarize-day-session'

const session = {
  id: 'push',
  name: 'Push A',
  focusLabel: 'Push',
  imageUrl: 'a.webp',
  exercises: [],
}
const scheduled: HomeDay = {
  index: 0,
  date: new Date(2026, 8, 7),
  initial: 'L',
  isToday: true,
  status: 'scheduled',
  session,
}
const planned = { setCount: 12, durationMinutes: 50 }

describe('summarizeDaySession', () => {
  it('propose de commencer ou de reprendre la séance du jour', () => {
    expect(summarizeDaySession(scheduled, false, planned)).toMatchObject({
      title: 'Push A',
      setCount: 12,
      action: 'start',
    })
    expect(summarizeDaySession(scheduled, true, planned)?.action).toBe('resume')
  })

  it('montre seulement les exercices d’un autre jour, et rattrape une séance manquée', () => {
    expect(summarizeDaySession({ ...scheduled, isToday: false }, false, planned)?.action).toBe(
      'preview',
    )
    expect(
      summarizeDaySession({ ...scheduled, isToday: false, status: 'missed' }, false, planned)
        ?.action,
    ).toBe('log')
  })

  it('résume ce qui a été fait', () => {
    const entry = {
      id: 'log-1',
      sessionName: 'Pull A',
      imageUrl: 'b.webp',
      durationMinutes: 41,
      completedAt: '2026-09-07T18:00:00.000Z',
      exercises: [
        {
          libraryExerciseId: 'curl-barre',
          name: 'Curl',
          thumbnailUrl: '',
          muscleGroup: 'bras' as const,
          sets: [
            { weight: 20, reps: 10, rir: null },
            { weight: 20, reps: 0, rir: null },
          ],
        },
      ],
    }

    expect(
      summarizeDaySession({ ...scheduled, status: 'done', entry }, false, planned),
    ).toMatchObject({ title: 'Pull A', setCount: 1, durationMinutes: 41, action: 'view' })
    expect(
      summarizeDaySession(
        { ...scheduled, status: 'done', session: undefined, entry },
        false,
        undefined,
      ),
    ).toMatchObject({ title: 'Pull A', action: 'view' })
  })

  it('ne donne rien un jour de repos', () => {
    expect(
      summarizeDaySession({ ...scheduled, status: 'rest', session: undefined }, false, planned),
    ).toBeUndefined()
  })
})
