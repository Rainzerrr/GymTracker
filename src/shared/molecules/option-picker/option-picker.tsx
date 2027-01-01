import { useSwipeSteps } from '@shared/hooks/use-swipe-steps'
import { classNames } from '@shared/utils/class-names/class-names'
import { OptionPickerNeighbour } from './option-picker-neighbour'
import type { OptionPickerProps } from './option-picker.types'
import './option-picker.scss'

const LONG_LABEL_LENGTH = 6

// Même geste que ValuePicker, pour une liste de choix dont les écarts ne sont pas réguliers.
export const OptionPicker = ({
  label,
  hint,
  isLabelHidden = false,
  options,
  value,
  onChange,
}: OptionPickerProps) => {
  const currentIndex = options.findIndex((option) => option.value === value)
  const currentLabel = options[currentIndex]?.label ?? ''
  const swipe = useSwipeSteps((direction) => {
    const next = options[currentIndex + direction]

    if (next) {
      onChange(next.value)
    }
  })
  const currentClassName = classNames(
    'option-picker__current',
    currentLabel.length > LONG_LABEL_LENGTH && 'option-picker__current--long',
  )

  return (
    <div className="option-picker">
      {!isLabelHidden && (
        <div className="option-picker__header">
          <span className="option-picker__label">{label}</span>
          {hint && <span className="option-picker__hint">{hint}</span>}
        </div>
      )}
      <fieldset className="option-picker__track" aria-label={label} {...swipe}>
        <OptionPickerNeighbour option={options[currentIndex - 2]} isFar onSelect={onChange} />
        <OptionPickerNeighbour option={options[currentIndex - 1]} onSelect={onChange} />
        <output className={currentClassName}>{currentLabel}</output>
        <OptionPickerNeighbour option={options[currentIndex + 1]} onSelect={onChange} />
        <OptionPickerNeighbour option={options[currentIndex + 2]} isFar onSelect={onChange} />
      </fieldset>
    </div>
  )
}
