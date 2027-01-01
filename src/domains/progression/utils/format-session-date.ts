import i18n from '@shared/i18n/i18n'

const MONTHS_WITHOUT_YEAR = 11

const isLongAgo = (date: Date, now: Date): boolean => {
  const limit = new Date(now)
  limit.setMonth(limit.getMonth() - MONTHS_WITHOUT_YEAR)

  return date < limit
}

// « Ven. 1 janv. » dans une liste, « Vendredi 1 janvier » en titre. L'année n'apparaît que pour une
// date assez ancienne pour prêter à confusion.
export const formatSessionDate = (
  iso: string,
  style: 'short' | 'long',
  now: Date = new Date(),
  locale = i18n.language,
): string => {
  const date = new Date(iso)
  const label = new Intl.DateTimeFormat(locale, {
    weekday: style,
    day: 'numeric',
    month: style,
    year: isLongAgo(date, now) ? 'numeric' : undefined,
  }).format(date)

  return label.charAt(0).toUpperCase() + label.slice(1)
}
