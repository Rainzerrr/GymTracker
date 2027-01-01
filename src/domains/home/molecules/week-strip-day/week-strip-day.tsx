import { useTranslation } from 'react-i18next'
import { Icon, type IconName } from '@shared/atoms/icon'
import { classNames } from '@shared/utils/class-names/class-names'
import { getTodayLabel } from '@shared/utils/date/get-today-label'
import type { HomeDay } from '../../types/home-day'
import type { WeekDayStatus } from '../../types/week-day-status'
import './week-strip-day.scss'

const STATUS_ICONS: Partial<Record<WeekDayStatus, IconName>> = {
  done: 'check',
  missed: 'close',
}

type WeekStripDayProps = {
  day: HomeDay
  isSelected: boolean
  onClick: () => void
}

export const WeekStripDay = ({ day, isSelected, onClick }: WeekStripDayProps) => {
  const { t } = useTranslation('home')
  const { date, initial, status, isToday } = day
  const icon = STATUS_ICONS[status]
  const className = classNames(
    'week-strip-day',
    `week-strip-day--${status}`,
    isToday && 'week-strip-day--today',
    isSelected && 'week-strip-day--selected',
  )

  return (
    <button
      type="button"
      className={className}
      aria-label={`${getTodayLabel(date)}, ${t(`dayStatus.${status}`)}`}
      aria-pressed={isSelected}
      aria-current={isToday ? 'date' : undefined}
      onClick={onClick}
    >
      <span>{initial}</span>
      <span className="week-strip-day__mark">
        {icon ? <Icon name={icon} size="sm" /> : <span className="week-strip-day__dot" />}
      </span>
    </button>
  )
}
