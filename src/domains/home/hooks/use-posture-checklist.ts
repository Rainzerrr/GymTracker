import { useLocalStorageState } from '@shared/hooks/use-local-storage-state'
import { isRecord } from '@shared/utils/storage/guards'
import { usePostureRoutine } from './use-posture-routine'

const STORAGE_KEY = 'home/posture-progress'

type PostureProgress = { date: string; doneSteps: number[] }

const isPostureProgress = (value: unknown): value is PostureProgress =>
  isRecord<PostureProgress>(value) && Array.isArray(value.doneSteps)

// Étapes cochées dans la journée : elles survivent à un changement d'onglet, et cocher la dernière
// valide la routine du jour.
export const usePostureChecklist = (todayKey: string) => {
  const {
    isEnabled,
    steps: storedSteps,
    isValidatedToday,
    validateToday,
  } = usePostureRoutine(todayKey)
  const [progress, setProgress] = useLocalStorageState<PostureProgress>(
    STORAGE_KEY,
    { date: '', doneSteps: [] },
    { isValid: isPostureProgress },
  )

  const labels = storedSteps.filter((step) => step.trim() !== '')
  const doneToday = progress.date === todayKey ? progress.doneSteps : []
  const steps = labels.map((label, index) => ({
    label,
    isDone: isValidatedToday || doneToday.includes(index),
  }))

  const toggleStep = (index: number) => {
    const doneSteps = doneToday.includes(index)
      ? doneToday.filter((step) => step !== index)
      : [...doneToday, index]

    setProgress({ date: todayKey, doneSteps })

    if (labels.every((_label, position) => doneSteps.includes(position))) {
      validateToday()
    }
  }

  return { isEnabled, steps, isValidated: isValidatedToday, toggleStep, validate: validateToday }
}

export type PostureChecklistState = ReturnType<typeof usePostureChecklist>
