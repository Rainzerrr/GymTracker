import i18n from '@shared/i18n/i18n'

// « vendredi » en français, « Friday » en anglais : la casse attendue au milieu d'une phrase.
export const formatWeekday = (date: Date, locale = i18n.language): string =>
  new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(date)

export const formatWeekdayTitle = (date: Date, locale = i18n.language): string => {
  const label = formatWeekday(date, locale)

  return label.charAt(0).toUpperCase() + label.slice(1)
}
