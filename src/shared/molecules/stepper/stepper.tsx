import { useTranslation } from 'react-i18next'
import { IconButton } from '@shared/atoms/icon-button'
import type { StepperProps } from './stepper.types'
import './stepper.scss'

export const Stepper = ({ value, min = 1, max = 10, onChange }: StepperProps) => {
  const { t } = useTranslation('common')

  return (
    <div className="stepper">
      <IconButton
        icon="minus"
        label={t('actions.decrease')}
        variant="quiet"
        size="sm"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      />
      <span className="stepper__value">{value}</span>
      <IconButton
        icon="plus"
        label={t('actions.increase')}
        variant="quiet"
        size="sm"
        disabled={value >= max}
        onClick={() => onChange(Math.min(max, value + 1))}
      />
    </div>
  )
}
