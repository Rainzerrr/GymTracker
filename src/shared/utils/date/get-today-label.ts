import i18n from '@shared/i18n/i18n'

export const getTodayLabel = (referenceDate: Date = new Date(), locale = i18n.language): string => {
  const formatter = new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
  const label = formatter.format(referenceDate)

  return label.charAt(0).toUpperCase() + label.slice(1)
}
