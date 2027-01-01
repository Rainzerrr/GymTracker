import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import { findLastEntry } from '@domains/seance-active/utils/session-entries'
import type { SessionDraft } from '../../types/workout-session'
import { formatSessionSummary } from '../../utils/format-session-summary'
import { getFocusLabel } from '../../utils/get-focus-label'
import { getSessionMinutes } from '../../utils/session-duration'

type SessionSummaryProps = {
  sessionId: string
  draft: SessionDraft
  isDirty: boolean
}

// « Pull, 4 exercices, 52 min ». Dès que la séance change, sa durée passée ne vaut plus rien.
export const SessionSummary = ({ sessionId, draft, isDirty }: SessionSummaryProps) => {
  const { sessionLog } = useSessionLog()
  const lastEntry = isDirty
    ? undefined
    : findLastEntry(sessionLog, { id: sessionId, name: draft.name })
  const exerciseCount = draft.exercises.length
  const summary = [
    draft.focusLabel && getFocusLabel(draft.focusLabel),
    formatSessionSummary(exerciseCount, getSessionMinutes(draft.exercises, lastEntry)),
  ]

  return <p className="session-builder-page__summary">{summary.filter(Boolean).join(', ')}</p>
}
