import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { ActionButton } from '@shared/molecules/action-button'
import './onboarding-start-actions.scss'

type OnboardingStartActionsProps = {
  // Premier lancement, sans aucune séance : on propose de démarrer un programme.
  hasNoSessions: boolean
  onInstallStarter: () => void
  onCreateSession: () => void
  onSeeRanks: () => void
  onFinish: () => void
}

export const OnboardingStartActions = ({
  hasNoSessions,
  onInstallStarter,
  onCreateSession,
  onSeeRanks,
  onFinish,
}: OnboardingStartActionsProps) => {
  const { t } = useTranslation('onboarding')

  if (!hasNoSessions) {
    return (
      <div className="onboarding-start-actions">
        <ActionButton label={t('start.go')} icon="check" onClick={onFinish} />
        <Button label={t('start.seeRanks')} variant="surface" fullWidth onClick={onSeeRanks} />
      </div>
    )
  }

  return (
    <div className="onboarding-start-actions">
      <ActionButton label={t('start.installStarter')} icon="play" onClick={onInstallStarter} />
      <Button
        label={t('start.createSession')}
        variant="surface"
        fullWidth
        onClick={onCreateSession}
      />
      <Button label={t('start.later')} variant="quiet" size="sm" fullWidth onClick={onFinish} />
    </div>
  )
}
