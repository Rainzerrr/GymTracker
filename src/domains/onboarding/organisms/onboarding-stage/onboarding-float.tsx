import { useTranslation } from 'react-i18next'
import { FloatingStat } from '@shared/molecules/floating-stat'
import type { OnboardingFloat as Float, OnboardingStepId } from '../../data/onboarding-steps'
import { FloatingGauge } from '../../molecules/floating-gauge'

type OnboardingFloatProps = { stepId: OnboardingStepId; float: Float }

export const OnboardingFloat = ({ stepId, float }: OnboardingFloatProps) => {
  const { t } = useTranslation('onboarding')
  const value = t(`${stepId}.floats.${float.id}.value`)
  const label = t(`${stepId}.floats.${float.id}.label`)

  return 'icon' in float ? (
    <FloatingStat icon={float.icon} tone={float.tone} value={value} label={label} />
  ) : (
    <FloatingGauge progress={float.progress} figure={float.figure} value={value} label={label} />
  )
}
