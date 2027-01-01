import { useTranslation } from 'react-i18next'
import { ValuePicker } from '@shared/molecules/value-picker'
import './duration-field.scss'

const STEP_MINUTES = 5
const MAX_MINUTES = 300

type DurationFieldProps = {
  minutes: number
  onChange: (minutes: number) => void
}

export const DurationField = ({ minutes, onChange }: DurationFieldProps) => {
  const { t } = useTranslation('seanceActive')

  return (
    <div className="duration-field">
      <ValuePicker
        label={t('log.duration')}
        hint={t('stats.minutes')}
        value={minutes}
        step={STEP_MINUTES}
        min={1}
        max={MAX_MINUTES}
        onChange={(next) => onChange(Math.round(next))}
      />
    </div>
  )
}
