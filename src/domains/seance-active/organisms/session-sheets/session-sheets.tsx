import type { LiveSheet } from '../../contexts/live-session-context'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { findExercise } from '../../utils/live-session/live-exercise'
import { FinishSheet } from '../finish-sheet'
import { OptionsSheet } from '../options-sheet'
import { LiveDraftSheet } from './live-draft-sheet'
import { LiveNoteSheet } from './live-note-sheet'
import { LiveReplaceSheet } from './live-replace-sheet'
import { LiveSearchSheet } from './live-search-sheet'
import { LiveSetSheet } from './live-set-sheet'

type SessionSheetsProps = { sheet: LiveSheet | null }

// Aiguillage vers la feuille ouverte.
export const SessionSheets = ({ sheet }: SessionSheetsProps) => {
  const { session } = useLiveSessionContext()

  if (sheet === null) {
    return null
  }

  if (sheet.kind === 'options') {
    return <OptionsSheet />
  }

  if (sheet.kind === 'finish') {
    return <FinishSheet />
  }

  if (sheet.kind === 'draft') {
    return <LiveDraftSheet />
  }

  if (sheet.kind === 'set') {
    return <LiveSetSheet position={sheet.position} />
  }

  const exercise = sheet.exerciseId ? findExercise(session, sheet.exerciseId) : undefined

  if (sheet.kind === 'search') {
    return <LiveSearchSheet exercise={exercise} />
  }

  if (!exercise) {
    return null
  }

  return sheet.kind === 'replace' ? (
    <LiveReplaceSheet exercise={exercise} />
  ) : (
    <LiveNoteSheet exercise={exercise} />
  )
}
