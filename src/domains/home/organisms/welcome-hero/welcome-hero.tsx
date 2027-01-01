import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { ActionButton } from '@shared/molecules/action-button'
import { AthleteStage } from '@shared/molecules/athlete-stage'
import { ScreenTitle } from '@shared/molecules/screen-title'
import './welcome-hero.scss'

const WELCOME_IMAGE_URL = '/images/athletes/charge-disque.webp'

type WelcomeHeroProps = {
  onInstallStarter: () => void
  onCreateSession: () => void
}

export const WelcomeHero = ({ onInstallStarter, onCreateSession }: WelcomeHeroProps) => {
  const { t } = useTranslation('home')

  return (
    <section className="welcome-hero">
      <ScreenTitle title={t('welcome.title')} subtitle={t('welcome.meta')} size="lg" />
      <AthleteStage src={WELCOME_IMAGE_URL} />
      <div className="welcome-hero__actions">
        <ActionButton
          icon="calendar"
          label={t('welcome.installStarter')}
          onClick={onInstallStarter}
        />
        <Button
          label={t('welcome.createSession')}
          icon="plus"
          variant="surface"
          fullWidth
          onClick={onCreateSession}
        />
      </div>
    </section>
  )
}
