import { Icon } from '@shared/atoms/icon'
import type { SettingRowProps } from './setting-row.types'
import './setting-row.scss'

export const SettingRow = ({
  title,
  subtitle,
  control,
  element: Element = 'div',
  onOpen,
}: SettingRowProps) => {
  const text = (
    <span className="setting-row__text">
      <span className="setting-row__title">{title}</span>
      {subtitle && <span className="setting-row__subtitle">{subtitle}</span>}
    </span>
  )

  if (onOpen) {
    return (
      <button type="button" className="setting-row" onClick={onOpen}>
        {text}
        <span className="setting-row__arrow">
          <Icon name="right" size="sm" />
        </span>
      </button>
    )
  }

  return (
    <Element className="setting-row">
      {text}
      {control}
    </Element>
  )
}
