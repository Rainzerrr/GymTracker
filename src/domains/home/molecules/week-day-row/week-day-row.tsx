import { useTranslation } from 'react-i18next'
import { Thumbnail } from '@shared/atoms/thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import type { HomeDay } from '../../types/home-day'
import { formatWeekdayTitle } from '../../utils/format-weekday'

type WeekDayRowProps = {
  day: HomeDay
  onClick: () => void
}

export const WeekDayRow = ({ day, onClick }: WeekDayRowProps) => {
  const { t } = useTranslation('home')
  const { session, entry, isToday, status, date } = day
  const hasSession = entry !== undefined || session !== undefined
  const title = entry?.sessionName ?? session?.name ?? t('rest.title')
  const imageUrl = entry?.imageUrl ?? session?.imageUrl
  const weekday = formatWeekdayTitle(date)
  const subtitle = hasSession
    ? t('week.day', { day: weekday, status: t(`dayStatus.${status}`) })
    : weekday
  const baseVariant = imageUrl ? 'surface' : 'ghost'

  return (
    <ListRow
      leading={<Thumbnail src={imageUrl} fallbackIcon="moon" size="sm" />}
      title={title}
      subtitle={subtitle}
      variant={isToday ? 'accent' : baseVariant}
      onClick={onClick}
    />
  )
}
