import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useSessions } from '@domains/seances/hooks/use-sessions'
import { useStarterProgram } from '@domains/seances/hooks/use-starter-program'
import { ActionButton } from '@shared/molecules/action-button'
import { OnboardingProgress } from '../../atoms/onboarding-progress'
import { ONBOARDING_STEPS } from '../../data/onboarding-steps'
import { useOnboardingCarousel } from '../../hooks/use-onboarding-carousel'
import { useOnboardingStatus } from '../../hooks/use-onboarding-status'
import { OnboardingLanguage } from '../../molecules/onboarding-language'
import { OnboardingPanel } from '../../organisms/onboarding-panel'
import { OnboardingStage } from '../../organisms/onboarding-stage'
import { OnboardingStartActions } from '../../organisms/onboarding-start-actions'
import './onboarding-page.scss'

export const OnboardingPage = () => {
  const { t } = useTranslation('onboarding')
  const navigate = useNavigate()
  const { sessions } = useSessions()
  const { installStarterProgram } = useStarterProgram()
  const { markSeen } = useOnboardingStatus()
  const carousel = useOnboardingCarousel(ONBOARDING_STEPS.length)

  const step = ONBOARDING_STEPS[carousel.index]
  const hasNoSessions = sessions.length === 0
  const isFirstLaunchEnd = carousel.isLast && hasNoSessions
  const text = t(isFirstLaunchEnd ? 'start.textFirst' : `${step.id}.text`)

  // Toute sortie (passer, terminer, action finale) compte comme « vu ».
  const leaveTo = (destination: string, prepare?: () => void) =>
    carousel.runUnlessDoubleTap(() => {
      prepare?.()
      markSeen()
      navigate(destination, { replace: true })
    })

  const startProps = {
    hasNoSessions,
    onInstallStarter: () => leaveTo('/', installStarterProgram),
    onCreateSession: () => leaveTo('/seances/nouvelle'),
    onSeeRanks: () => leaveTo('/progression/rangs'),
    onFinish: () => leaveTo('/'),
  }

  const actions = carousel.isLast ? (
    <OnboardingStartActions {...startProps} />
  ) : (
    <ActionButton label={t('controls.next')} icon="right" onClick={carousel.next} />
  )

  return (
    <section
      className="onboarding-page"
      aria-roledescription="carousel"
      aria-label={t('aria.carousel')}
      {...carousel.swipeHandlers}
    >
      <header className="onboarding-page__top">
        <OnboardingProgress
          count={ONBOARDING_STEPS.length}
          current={carousel.index}
          onSelect={carousel.goTo}
        />
        {!carousel.isLast && (
          <button type="button" className="onboarding-page__skip" onClick={() => leaveTo('/')}>
            {t('controls.skip')}
          </button>
        )}
      </header>
      <div className="onboarding-page__stage">
        <OnboardingStage step={step} direction={carousel.direction} />
        {carousel.isFirst && <OnboardingLanguage />}
      </div>
      <div className="onboarding-page__panel">
        <OnboardingPanel title={t(`${step.id}.title`)} text={text}>
          {actions}
        </OnboardingPanel>
      </div>
    </section>
  )
}
