import { useSwipeSteps } from '@shared/hooks/use-swipe-steps'
import { buildWheelSlots } from '@shared/utils/number/build-wheel-slots'
import './option-wheel.scss'

type WheelOption = { value: string; label: string }

type OptionWheelProps = {
  label: string
  options: WheelOption[]
  value: string
  onChange: (value: string) => void
}

const SLOT_SIZES = ['far', 'near', 'selected', 'near', 'far']

// Même geste que ValuePicker, pour une liste de choix fixes : toucher un voisin ou glisser.
export const OptionWheel = ({ label, options, value, onChange }: OptionWheelProps) => {
  const selectedIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  )
  const swipe = useSwipeSteps((direction) => {
    const next = options[selectedIndex + direction]

    if (next) {
      onChange(next.value)
    }
  })

  return (
    <fieldset className="option-wheel" aria-label={label} {...swipe}>
      {buildWheelSlots(options, selectedIndex).map((option, index) => {
        const size = SLOT_SIZES[index]
        const className = `option-wheel__slot option-wheel__slot--${size}`

        if (option === null) {
          return (
            <span key={`empty-${index}`} className={`${className} option-wheel__slot--empty`} />
          )
        }

        return (
          <button
            key={option.value}
            type="button"
            className={className}
            aria-pressed={size === 'selected'}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </fieldset>
  )
}
