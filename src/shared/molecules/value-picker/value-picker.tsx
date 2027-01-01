import { useDecimalInput } from '@shared/hooks/use-decimal-input'
import { useSwipeSteps } from '@shared/hooks/use-swipe-steps'
import { buildPickerValues } from '@shared/utils/number/build-picker-values'
import { ValuePickerNeighbour } from './value-picker-neighbour'
import type { ValuePickerProps } from './value-picker.types'
import './value-picker.scss'

// Réglage au pouce : toucher une valeur voisine, glisser, ou toucher le centre pour la taper.
export const ValuePicker = ({
  label,
  hint,
  value,
  step = 1,
  min = 0,
  max = 999,
  onChange,
}: ValuePickerProps) => {
  const [farLower, lower, , higher, farHigher] = buildPickerValues(value, step, min, max)
  const clampAndChange = (next: number) => onChange(Math.min(max, Math.max(min, next)))
  const input = useDecimalInput(value, clampAndChange)
  const swipe = useSwipeSteps((direction) => clampAndChange(value + direction * step))

  return (
    <div className="value-picker">
      <div className="value-picker__header">
        <span className="value-picker__label">{label}</span>
        {hint && <span className="value-picker__hint">{hint}</span>}
      </div>
      <div className="value-picker__track" {...swipe}>
        <ValuePickerNeighbour value={farLower} distance="far" onSelect={onChange} />
        <ValuePickerNeighbour value={lower} distance="near" onSelect={onChange} />
        <input
          className="value-picker__value"
          type="text"
          inputMode="decimal"
          aria-label={label}
          {...input}
        />
        <ValuePickerNeighbour value={higher} distance="near" onSelect={onChange} />
        <ValuePickerNeighbour value={farHigher} distance="far" onSelect={onChange} />
      </div>
    </div>
  )
}
