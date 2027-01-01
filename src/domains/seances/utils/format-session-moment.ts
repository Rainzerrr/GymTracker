import i18n from '@shared/i18n/i18n'
import { formatRelativeDays } from '@shared/utils/date/format-relative-days'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'

const DAYS_NAMED_BY_WEEKDAY = 6

const daysAgo = (now: Date, count: number) => {
  const date = new Date(now)
  date.setDate(date.getDate() - count)

  return toLocalDateKey(date)
}

// « hier », « lundi » dans les six derniers jours, puis « il y a 2 semaines ».
const formatWhen = (date: Date, now: Date) => {
  const key = toLocalDateKey(date)
  const isNamedDay = key < daysAgo(now, 1) && key >= daysAgo(now, DAYS_NAMED_BY_WEEKDAY)

  return isNamedDay
    ? new Intl.DateTimeFormat(i18n.language, { weekday: 'long' }).format(date)
    : formatRelativeDays(date, now)
}

export const formatLastDone = (completedAt: string | undefined, now = new Date()): string =>
  completedAt
    ? i18n.t('list.lastDone', { ns: 'seances', when: formatWhen(new Date(completedAt), now) })
    : i18n.t('list.neverDone', { ns: 'seances' })
