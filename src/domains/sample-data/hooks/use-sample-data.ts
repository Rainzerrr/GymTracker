import { useTranslation } from 'react-i18next'
import { isSampleActive, restoreSavedData, writeSampleValues } from '../utils/sample-storage'

// L'app garde en mémoire une partie de ce qu'elle a lu : on la relance sur ses nouvelles données.
const restartApp = () => {
  window.location.href = '/'
}

export const useSampleData = () => {
  const { t } = useTranslation('sampleData')

  const loadSample = async () => {
    const { buildSampleValues } = await import('../utils/build-sample-values')
    const notes = t('notes', { returnObjects: true }) as string[]

    writeSampleValues(window.localStorage, buildSampleValues(new Date(), notes))
    restartApp()
  }

  const restoreData = () => {
    restoreSavedData(window.localStorage)
    restartApp()
  }

  return { isActive: isSampleActive(window.localStorage), loadSample, restoreData }
}
