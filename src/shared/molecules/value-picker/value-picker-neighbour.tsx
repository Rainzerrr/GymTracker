import { formatNumber } from '@shared/utils/number/format-number'

type ValuePickerNeighbourProps = {
  value: number | null
  distance: 'near' | 'far'
  onSelect: (value: number) => void
}

export const ValuePickerNeighbour = ({ value, distance, onSelect }: ValuePickerNeighbourProps) => {
  const className = `value-picker__neighbour value-picker__neighbour--${distance}`

  if (value === null) {
    return <span className={`${className} value-picker__neighbour--empty`} />
  }

  return (
    <button type="button" className={className} onClick={() => onSelect(value)}>
      {formatNumber(value)}
    </button>
  )
}
