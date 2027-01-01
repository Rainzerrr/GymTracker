import { Icon } from '@shared/atoms/icon'
import type { ListRowProps } from './list-row.types'
import './list-row.scss'

export const ListRow = ({
  title,
  leading,
  icon,
  overline,
  subtitle,
  meta,
  trailing,
  action,
  variant = 'surface',
  onClick,
}: ListRowProps) => {
  const className = `list-row list-row--${variant}`
  const content = (
    <>
      {leading}
      {icon && (
        <span className="list-row__icon">
          <Icon name={icon} />
        </span>
      )}
      <span className="list-row__text">
        {overline && <span className="list-row__overline">{overline}</span>}
        <span className="list-row__title">{title}</span>
        {subtitle && <span className="list-row__subtitle">{subtitle}</span>}
        {meta}
      </span>
      {trailing && <span className="list-row__trailing">{trailing}</span>}
    </>
  )

  return (
    <div className={className}>
      {onClick ? (
        <button type="button" className="list-row__main" onClick={onClick}>
          {content}
        </button>
      ) : (
        <div className="list-row__main">{content}</div>
      )}
      {action && <div className="list-row__action">{action}</div>}
    </div>
  )
}
