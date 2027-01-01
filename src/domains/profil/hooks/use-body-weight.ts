import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import { isArray, isFiniteNumber } from '@shared/utils/storage/guards'
import { removeBodyWeightEntry, upsertBodyWeightEntry } from '../utils/body-weight-history'
import type { BodyWeightEntry } from '../utils/body-weight-history'

const STORAGE_KEY = 'profil/body-weight'
const HISTORY_STORAGE_KEY = 'profil/body-weight-history'

const DEFAULT_BODY_WEIGHT_KG = 80
export const MIN_BODY_WEIGHT_KG = 40
export const MAX_BODY_WEIGHT_KG = 160

export const useBodyWeight = () => {
  const [storedBodyWeightKg, setBodyWeightKg] = useLocalStorageState<number>(
    STORAGE_KEY,
    DEFAULT_BODY_WEIGHT_KG,
    { isValid: isFiniteNumber },
  )

  // La valeur brute peut être vide ou aberrante pendant la saisie : on borne à la lecture.
  const bodyWeightKg = Math.min(
    MAX_BODY_WEIGHT_KG,
    Math.max(MIN_BODY_WEIGHT_KG, storedBodyWeightKg || DEFAULT_BODY_WEIGHT_KG),
  )

  const [history, setHistory] = useLocalStorageState<BodyWeightEntry[]>(HISTORY_STORAGE_KEY, [], {
    isValid: isArray<BodyWeightEntry>,
  })

  const recordBodyWeight = (kg: number) => {
    setBodyWeightKg(kg)
    setHistory(upsertBodyWeightEntry(history, kg, new Date()))
  }

  // Supprimer la dernière pesée, souvent une faute de frappe, ramène le poids à la précédente.
  const removeEntry = (recordedAt: string) => {
    const remaining = removeBodyWeightEntry(history, recordedAt)
    const wasLatest = history.at(-1)?.recordedAt === recordedAt
    const previous = remaining.at(-1)

    setHistory(remaining)

    if (wasLatest) {
      setBodyWeightKg(previous?.kg ?? DEFAULT_BODY_WEIGHT_KG)
    }
  }

  // Sans pesée, la valeur par défaut sert aux calculs mais n'a pas à s'afficher comme la sienne.
  const isWeighed = history.length > 0 || storedBodyWeightKg !== DEFAULT_BODY_WEIGHT_KG

  return { bodyWeightKg, isWeighed, history, recordBodyWeight, removeEntry }
}
