import i18n from '@shared/i18n/i18n'

export const formatDateLabel = (iso: string, locale = i18n.language): string => {
  const formatter = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return formatter.format(new Date(iso))
}

export const formatShortDateLabel = (iso: string, locale = i18n.language): string => {
  const formatter = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short' })

  return formatter.format(new Date(iso))
}

// « mercredi 30 décembre »
export const formatWeekdayDate = (date: Date, locale = i18n.language): string =>
  new Intl.DateTimeFormat(locale, { weekday: 'long', day: 'numeric', month: 'long' }).format(date)
