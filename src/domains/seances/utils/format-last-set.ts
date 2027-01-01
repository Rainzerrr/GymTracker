import i18n from '@shared/i18n/i18n'
import { formatShortDateLabel } from '@shared/utils/date/format-date-label'
import { formatRelativeDays } from '@shared/utils/date/format-relative-days'
import { toLocalDateKey } from '@shared/utils/date/to-local-date-key'
import { formatNumber } from '@shared/utils/number/format-number'

type LastSet = { completedAt: string; weight: number; reps: number }

const formatWhen = (completedAt: string, now: Date) => {
  const date = new Date(completedAt)
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  const isRecent = [now, yesterday].some((day) => toLocalDateKey(day) === toLocalDateKey(date))

  return isRecent
    ? formatRelativeDays(date, now)
    : i18n.t('picker.onDate', { ns: 'seances', date: formatShortDateLabel(completedAt) })
}

// « 60 × 10 le 25 déc. », « 12 reps hier » sans charge, « jamais fait ».
export const formatLastSet = (lastSet: LastSet | undefined, now = new Date()): string => {
  if (!lastSet) {
    return i18n.t('picker.neverDone', { ns: 'seances' })
  }

  const { completedAt, weight, reps } = lastSet
  const performance =
    weight > 0
      ? `${formatNumber(weight)} × ${reps}`
      : i18n.t('picker.repCount', { ns: 'seances', count: reps })

  return `${performance} ${formatWhen(completedAt, now)}`
}
