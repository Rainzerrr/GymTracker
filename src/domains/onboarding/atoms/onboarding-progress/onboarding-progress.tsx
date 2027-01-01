import { useTranslation } from 'react-i18next'
import { classNames } from '@shared/utils/class-names/class-names'
import './onboarding-progress.scss'

type OnboardingProgressProps = {
  count: number
  current: number
  onSelect: (index: number) => void
}

export const OnboardingProgress = ({ count, current, onSelect }: OnboardingProgressProps) => {
  const { t } = useTranslation('onboarding')

  return (
    <ol className="onboarding-progress">
      {Array.from({ length: count }, (_unused, index) => {
        const isCurrent = index === current

        return (
          <li
            key={index}
            className={classNames(
              'onboarding-progress__item',
              isCurrent && 'onboarding-progress__item--current',
              index < current && 'onboarding-progress__item--done',
            )}
          >
            <button
              type="button"
              className="onboarding-progress__button"
              aria-label={t('aria.step', { current: index + 1, total: count })}
              aria-current={isCurrent ? 'step' : undefined}
              onClick={() => onSelect(index)}
            />
          </li>
        )
      })}
    </ol>
  )
}
