import { useSessionLog } from '@domains/seance-active/hooks/use-session-log'
import type { SessionDraft } from '../../types/workout-session'
import { formatSessionSummary } from '../../utils/format-session-summary'
import { getFocusLabel } from '../../utils/get-focus-label'
import { findLastEntry, getSessionMinutes } from '../../utils/session-duration'

type SessionSummaryProps = {
  draft: SessionDraft
  isDirty: boolean
}

// « Pull, 4 exercices, 52 min ». Dès que la séance change, sa durée passée ne vaut plus rien.
export const SessionSummary = ({ draft, isDirty }: SessionSummaryProps) => {
  const { sessionLog } = useSessionLog()
  const lastEntry = isDirty ? undefined : findLastEntry(sessionLog, draft.name)
  const exerciseCount = draft.exercises.length
  const summary = [
    draft.focusLabel && getFocusLabel(draft.focusLabel),
    formatSessionSummary(exerciseCount, getSessionMinutes(draft.exercises, lastEntry)),
  ]

  return <p className="session-builder-page__summary">{summary.filter(Boolean).join(', ')}</p>
}
