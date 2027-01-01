import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Athlete } from '@shared/atoms/athlete'
import { Button } from '@shared/atoms/button'
import { ActionButton } from '@shared/molecules/action-button'
import { BackHeader } from '@shared/molecules/back-header'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { PageTemplate } from '@shared/templates/page-template'
import { useSessionCompletion } from '../../hooks/use-session-completion'
import type { LiveSession } from '../../types/live-session'
import './session-conflict.scss'

type SessionConflictProps = {
  ongoing: LiveSession
  nextName: string
}

// Une seule séance à la fois : rien n'est écrasé sans le dire.
export const SessionConflict = ({ ongoing, nextName }: SessionConflictProps) => {
  const { t } = useTranslation('seanceActive')
  const navigate = useNavigate()
  const { completeSession } = useSessionCompletion()
  const doneSets = ongoing.exercises.reduce((total, { sets }) => total + sets.length, 0)

  return (
    <PageTemplate header={<BackHeader onBack={() => navigate('/')} />}>
      <ScreenTitle
        title={t('conflict.title', { name: ongoing.name })}
        subtitle={t('conflict.text', { count: doneSets })}
      />
      <div className="session-conflict__visual">
        <Athlete src={ongoing.imageUrl} />
      </div>
      <ActionButton
        label={t('conflict.resume', { name: ongoing.name })}
        icon="play"
        onClick={() => navigate(`/seance-active/${ongoing.sessionId}`, { replace: true })}
      />
      <Button
        label={t(doneSets > 0 ? 'conflict.saveAndStart' : 'conflict.start', { name: nextName })}
        variant="surface"
        fullWidth
        onClick={() => completeSession(ongoing)}
      />
    </PageTemplate>
  )
}
