const DAY_MS = 86_400_000
const DAYS_PER_WEEK = 7
const THURSDAY = 4

// Numéro de semaine ISO : la semaine commence lundi et appartient à l'année de son jeudi.
export const getIsoWeek = (date: Date): number => {
  const weekday = date.getDay() || DAYS_PER_WEEK
  const thursday = Date.UTC(
    date.getFullYear(),
    date.getMonth(),
    date.getDate() + THURSDAY - weekday,
  )
  const startOfYear = Date.UTC(new Date(thursday).getUTCFullYear(), 0, 1)

  return Math.ceil(((thursday - startOfYear) / DAY_MS + 1) / DAYS_PER_WEEK)
}
