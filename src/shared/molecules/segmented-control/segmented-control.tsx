import { classNames } from '@shared/utils/class-names/class-names'
import './segmented-control.scss'

type Segment<Value extends string> = { value: Value; label: string }

type SegmentedControlProps<Value extends string> = {
  label: string
  segments: Segment<Value>[]
  value: Value
  onChange: (value: Value) => void
}

export const SegmentedControl = <Value extends string>({
  label,
  segments,
  value,
  onChange,
}: SegmentedControlProps<Value>) => (
  <fieldset className="segmented-control" aria-label={label}>
    {segments.map((segment) => (
      <button
        key={segment.value}
        type="button"
        className={classNames(
          'segmented-control__segment',
          segment.value === value && 'segmented-control__segment--active',
        )}
        aria-pressed={segment.value === value}
        onClick={() => onChange(segment.value)}
      >
        {segment.label}
      </button>
    ))}
  </fieldset>
)
