import { useState } from 'react'
import { useBlocker } from 'react-router-dom'
import type { LiveSheet } from '../contexts/live-session-context'

// Feuille ouverte par-dessus la séance. Le retour arrière la referme au lieu de quitter la séance.
export const useSheetState = () => {
  const [sheet, setSheet] = useState<LiveSheet | null>(null)
  const closeSheet = () => setSheet(null)

  useBlocker(({ historyAction }) => {
    const isClosingSheet = sheet !== null && historyAction === 'POP'

    if (isClosingSheet) {
      closeSheet()
    }

    return isClosingSheet
  })

  return { sheet, openSheet: setSheet, closeSheet }
}
