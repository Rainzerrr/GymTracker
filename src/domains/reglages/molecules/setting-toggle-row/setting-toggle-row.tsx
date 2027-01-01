import { Switch } from '@shared/atoms/switch'
import { SettingRow } from '../setting-row'

type SettingToggleRowProps = {
  title: string
  subtitle?: string
  isOn: boolean
  onChange: (isOn: boolean) => void
}

export const SettingToggleRow = ({ title, subtitle, isOn, onChange }: SettingToggleRowProps) => (
  <SettingRow
    element="label"
    title={title}
    subtitle={subtitle}
    control={<Switch label={title} isOn={isOn} onChange={onChange} />}
  />
)
