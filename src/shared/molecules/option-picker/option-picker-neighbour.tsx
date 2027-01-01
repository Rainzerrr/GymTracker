import { classNames } from '@shared/utils/class-names/class-names'
import type { PickerOption } from './option-picker.types'

type OptionPickerNeighbourProps = {
  option: PickerOption | undefined
  isFar?: boolean
  onSelect: (value: number) => void
}

export const OptionPickerNeighbour = ({
  option,
  isFar = false,
  onSelect,
}: OptionPickerNeighbourProps) => {
  const className = classNames(
    'option-picker__neighbour',
    isFar && 'option-picker__neighbour--far',
    !option && 'option-picker__neighbour--empty',
  )

  return option ? (
    <button type="button" className={className} onClick={() => onSelect(option.value)}>
      {option.label}
    </button>
  ) : (
    <span className={className} />
  )
}
