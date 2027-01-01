export const SAVED_DATA_KEY = 'exemple/mes-donnees'

// Les réglages (langue, repos, routine…) restent ceux de la personne pendant l'essai.
const REPLACED_PREFIXES = ['seances/', 'seance-active/', 'profil/', 'home/']

type SampleStorage = Pick<Storage, 'length' | 'key' | 'getItem' | 'setItem' | 'removeItem'>

const listReplacedKeys = (storage: SampleStorage): string[] =>
  Array.from({ length: storage.length }, (_unused, index) => storage.key(index)).filter(
    (key): key is string =>
      key !== null && REPLACED_PREFIXES.some((prefix) => key.startsWith(prefix)),
  )

const removeReplacedKeys = (storage: SampleStorage) =>
  listReplacedKeys(storage).forEach((key) => storage.removeItem(key))

export const isSampleActive = (storage: SampleStorage) => storage.getItem(SAVED_DATA_KEY) !== null

// Met les vraies données à l'abri avant d'écrire les exemples. Les charger une seconde fois ne
// touche pas à cette copie : elle contiendrait sinon des exemples à la place des vraies données.
export const writeSampleValues = (storage: SampleStorage, values: Record<string, unknown>) => {
  if (!isSampleActive(storage)) {
    const saved = listReplacedKeys(storage).map((key) => [key, storage.getItem(key)])
    storage.setItem(SAVED_DATA_KEY, JSON.stringify(Object.fromEntries(saved)))
  }

  removeReplacedKeys(storage)
  Object.entries(values).forEach(([key, value]) => storage.setItem(key, JSON.stringify(value)))
}

// Retire les exemples, et tout ce qui a été fait pendant l'essai, puis remet les vraies données.
export const restoreSavedData = (storage: SampleStorage) => {
  const saved = storage.getItem(SAVED_DATA_KEY)

  if (saved === null) {
    return
  }

  const values = Object.entries(JSON.parse(saved) as Record<string, string>)

  removeReplacedKeys(storage)
  values.forEach(([key, raw]) => storage.setItem(key, raw))
  storage.removeItem(SAVED_DATA_KEY)
}
