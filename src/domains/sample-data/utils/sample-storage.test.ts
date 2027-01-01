import { beforeEach, describe, expect, it } from 'vitest'
import { isSampleActive, restoreSavedData, writeSampleValues } from './sample-storage'

const createStorage = (initial: Record<string, string>) => {
  const values = new Map(Object.entries(initial))

  return {
    get length() {
      return values.size
    },
    key: (index: number) => [...values.keys()][index] ?? null,
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
    dump: () => Object.fromEntries(values),
  }
}

const REAL_DATA = {
  'seances/sessions': '[{"id":"vraie"}]',
  'seance-active/in-progress': '{"sessionId":"vraie"}',
  'reglages/settings': '{"language":"fr"}',
}

describe('données d’exemple', () => {
  let storage = createStorage(REAL_DATA)

  beforeEach(() => {
    storage = createStorage(REAL_DATA)
  })

  it('remplace les données sans toucher aux réglages ni garder la séance en cours', () => {
    writeSampleValues(storage, { 'seances/sessions': ['exemple'] })

    expect(storage.getItem('seances/sessions')).toBe('["exemple"]')
    expect(storage.getItem('seance-active/in-progress')).toBeNull()
    expect(storage.getItem('reglages/settings')).toBe(REAL_DATA['reglages/settings'])
    expect(isSampleActive(storage)).toBe(true)
  })

  it('remet exactement les vraies données, même après deux chargements', () => {
    writeSampleValues(storage, { 'seances/sessions': ['exemple'] })
    writeSampleValues(storage, { 'profil/body-weight': 80 })
    storage.setItem('home/posture-progress', '{}')
    restoreSavedData(storage)

    expect(storage.dump()).toEqual(REAL_DATA)
  })

  it('ne fait rien si aucun exemple n’a été chargé', () => {
    restoreSavedData(storage)

    expect(storage.dump()).toEqual(REAL_DATA)
  })
})
