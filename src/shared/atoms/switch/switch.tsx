import { classNames } from '@shared/utils/class-names/class-names'
import './switch.scss'

type SwitchProps = {
  label: string
  isOn: boolean
  onChange: (isOn: boolean) => void
}

export const Switch = ({ label, isOn, onChange }: SwitchProps) => (
  <button
    type="button"
    role="switch"
    aria-checked={isOn}
    aria-label={label}
    className={classNames('switch', isOn && 'switch--on')}
    onClick={() => onChange(!isOn)}
  >
    <span className="switch__thumb" />
  </button>
)
