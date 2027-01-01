import { useState } from 'react'
import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'
import { PageTemplate } from '@shared/templates/page-template'
import { LiveSessionContext } from '../../contexts/live-session-context'
import type { LiveSheet } from '../../contexts/live-session-context'
import type { useLiveSession } from '../../hooks/use-live-session'
import { useLiveSessionNavigation } from '../../hooks/use-live-session-navigation'
import { useSessionWakeLock } from '../../hooks/use-session-wake-lock'
import type { LiveSession } from '../../types/live-session'
import { isSessionFinished } from '../../utils/live-session/live-exercise'
import { ExerciseBadge } from '../exercise-badge'
import { ExerciseStage } from '../exercise-stage'
import { RestView } from '../rest-view'
import { SessionHeader } from '../session-header'
import { SessionOutline } from '../session-outline'
import { SessionSheets } from '../session-sheets'
import { SetPanel } from '../set-panel'

type LiveSessionViewProps = {
  live: ReturnType<typeof useLiveSession>
  session: LiveSession
}

export const LiveSessionView = ({ live, session }: LiveSessionViewProps) => {
  const { settings } = useAppSettings()
  const { isOutlineOpen, openOutline, closeOutline, collapse, complete, discard } =
    useLiveSessionNavigation(live, session)
  const [sheet, openSheet] = useState<LiveSheet | null>(null)
  const closeSheet = () => openSheet(null)
  useSessionWakeLock(true)

  const canStartRest = !settings.autoStartRest && session.lastValidatedSet !== null
  const isRestFullScreen = session.rest !== null && !session.rest.isMinimized

  const validate = () => {
    const next = live.validate()

    if (next && isSessionFinished(next)) {
      openSheet({ kind: 'finish' })
    }
  }

  const exerciseView = isRestFullScreen ? (
    <RestView />
  ) : (
    <>
      <ExerciseStage badge={<ExerciseBadge canStartRest={canStartRest} />} />
      <SetPanel />
    </>
  )

  return (
    <LiveSessionContext
      value={{
        session,
        apply: live.apply,
        updateDraft: live.updateDraft,
        validate,
        complete,
        discard,
        openSheet,
        closeSheet,
        openOutline,
      }}
    >
      <PageTemplate
        header={
          <SessionHeader
            startedAt={session.startedAt}
            onCollapse={isOutlineOpen ? closeOutline : collapse}
            onFinish={() => openSheet({ kind: 'finish' })}
          />
        }
      >
        {isOutlineOpen ? <SessionOutline /> : exerciseView}
      </PageTemplate>
      <SessionSheets sheet={sheet} />
    </LiveSessionContext>
  )
}
