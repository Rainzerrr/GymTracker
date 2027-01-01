import { Athlete } from '@shared/atoms/athlete'
import type { OnboardingStep } from '../../data/onboarding-steps'
import { delayStyle } from '../../utils/delay-style'
import type { CarouselDirection } from '../../utils/move-to-step'
import { OnboardingFloat } from './onboarding-float'
import './onboarding-stage.scss'

const FIRST_FLOAT_DELAY_S = 0.25
const FLOAT_INTERVAL_S = 0.12

type OnboardingStageProps = {
  step: OnboardingStep
  direction: CarouselDirection
}

// La scène est remontée à chaque étape (`key`) : elle glisse depuis le côté d'où l'on vient, puis
// les repères arrivent l'un après l'autre.
export const OnboardingStage = ({ step, direction }: OnboardingStageProps) => (
  <div key={step.id} className={`onboarding-stage onboarding-stage--${direction}`}>
    <div className={`onboarding-stage__athlete onboarding-stage__athlete--${step.id}`}>
      <Athlete src={`/images/athletes/${step.athlete}.webp`} />
    </div>
    {step.floats.map((float, index) => (
      <div
        key={float.id}
        className={`onboarding-stage__float onboarding-stage__float--${float.spot}`}
        style={delayStyle(FIRST_FLOAT_DELAY_S + index * FLOAT_INTERVAL_S)}
      >
        <OnboardingFloat stepId={step.id} float={float} />
      </div>
    ))}
  </div>
)
