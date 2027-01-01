import { Icon } from '@shared/atoms/icon'
import './set-chip.scss'

export type SetChipStatus = 'done' | 'current' | 'todo' | 'skipped'

type SetChipProps = {
  number: number
  value: string
  status: SetChipStatus
  label: string
  onClick: () => void
}

export const SetChip = ({ number, value, status, label, onClick }: SetChipProps) => (
  <button
    type="button"
    className={`set-chip set-chip--${status}`}
    aria-label={label}
    aria-current={status === 'current' ? 'step' : undefined}
    onClick={onClick}
  >
    <span className="set-chip__number">
      {number}
      {status === 'done' && <Icon name="check" size="sm" />}
    </span>
    <span className="set-chip__value">{value}</span>
  </button>
)
