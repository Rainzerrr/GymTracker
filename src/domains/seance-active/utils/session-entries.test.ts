import { describe, expect, it } from 'vitest'
import type { SessionLogEntry } from '../types/session-log-entry'
import { findLastEntry, linkEntriesToSession } from './session-entries'

const buildEntry = (id: string, patch: Partial<SessionLogEntry>): SessionLogEntry => ({
  id,
  sessionName: 'Push A',
  imageUrl: '',
  durationMinutes: 50,
  completedAt: '2026-09-07T18:00:00.000Z',
  exercises: [],
  ...patch,
})

describe('findLastEntry', () => {
  it('retrouve la dernière entrée par identifiant, même après un changement de nom', () => {
    const log = [
      buildEntry('ancienne', { sessionId: 'push', completedAt: '2026-09-01T18:00:00.000Z' }),
      buildEntry('récente', { sessionId: 'push' }),
      buildEntry('autre', { sessionId: 'pull', completedAt: '2026-09-09T18:00:00.000Z' }),
    ]

    expect(findLastEntry(log, { id: 'push', name: 'Pecs' })?.id).toBe('récente')
  })

  it('se contente du nom pour les entrées sans identifiant', () => {
    const log = [buildEntry('sans-id', {})]

    expect(findLastEntry(log, { id: 'push', name: 'Push A' })?.id).toBe('sans-id')
    expect(findLastEntry(log, { id: 'push', name: 'Pecs' })).toBeUndefined()
  })
})

describe('linkEntriesToSession', () => {
  it('rattache les anciennes entrées du même nom sans toucher aux autres', () => {
    const log = [
      buildEntry('a', {}),
      buildEntry('b', { sessionName: 'Pull A' }),
      buildEntry('c', { sessionId: 'copie' }),
    ]
    const linked = linkEntriesToSession(log, { id: 'push', name: 'Push A' })

    expect(linked.map(({ sessionId }) => sessionId)).toEqual(['push', undefined, 'copie'])
  })
})
