import { useState } from 'react'
import type { ChangeEvent, FocusEvent, KeyboardEvent } from 'react'
import { formatNumber, parseDecimal } from '@shared/utils/number/format-number'

// Champ numérique libre pendant la frappe (vide, virgule…) : la valeur n'est transmise qu'une fois
// la saisie terminée, et l'ancienne revient si elle est illisible.
export const useDecimalInput = (value: number, onCommit: (value: number) => void) => {
  const [draft, setDraft] = useState<string | null>(null)

  const commit = () => {
    const parsed = draft === null ? null : parseDecimal(draft)

    if (parsed !== null) {
      onCommit(parsed)
    }

    setDraft(null)
  }

  return {
    value: draft ?? formatNumber(value),
    onChange: (event: ChangeEvent<HTMLInputElement>) => setDraft(event.target.value),
    onFocus: (event: FocusEvent<HTMLInputElement>) => event.target.select(),
    onBlur: commit,
    onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
      if (event.key === 'Enter') {
        event.currentTarget.blur()
      }
    },
  }
}
