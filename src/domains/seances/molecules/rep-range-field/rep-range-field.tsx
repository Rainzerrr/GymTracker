import { useTranslation } from 'react-i18next'
import { Stepper } from '@shared/molecules/stepper'
import './rep-range-field.scss'

const MAX_REPS = 50

type RepRangeFieldProps = {
  min: number
  max: number
  isMax: boolean
  onChange: (range: { repsMin: number; repsMax: number }) => void
}

// Les deux bornes se poussent l'une l'autre : la fourchette reste toujours dans le bon ordre.
export const RepRangeField = ({ min, max, isMax, onChange }: RepRangeFieldProps) => {
  const { t } = useTranslation('seances')
  const hint = !isMax && min < max && t('config.repsRange', { min, max })

  return (
    <div className="rep-range-field">
      <div className="rep-range-field__header">
        <span className="rep-range-field__label">{t('config.reps')}</span>
        {hint && <span className="rep-range-field__hint">{hint}</span>}
      </div>
      {!isMax && (
        <div className="rep-range-field__bounds">
          <fieldset className="rep-range-field__bound" aria-label={t('config.repsLowerBound')}>
            <Stepper
              value={min}
              max={MAX_REPS}
              onChange={(next) => onChange({ repsMin: next, repsMax: Math.max(next, max) })}
            />
          </fieldset>
          <fieldset className="rep-range-field__bound" aria-label={t('config.repsUpperBound')}>
            <Stepper
              value={max}
              max={MAX_REPS}
              onChange={(next) => onChange({ repsMin: Math.min(min, next), repsMax: next })}
            />
          </fieldset>
        </div>
      )}
    </div>
  )
}
