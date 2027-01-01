const MINUTES_PER_HOUR = 60
// Au-delà, les minutes n'apportent plus rien au total.
const HOURS_ONLY_FROM = 10

export const formatTrainingDuration = (totalMinutes: number): string => {
  if (totalMinutes < MINUTES_PER_HOUR) {
    return `${totalMinutes} min`
  }

  const hours = Math.floor(totalMinutes / MINUTES_PER_HOUR)
  const minutes = totalMinutes % MINUTES_PER_HOUR
  const showsMinutes = minutes > 0 && hours < HOURS_ONLY_FROM

  return showsMinutes ? `${hours} h ${String(minutes).padStart(2, '0')}` : `${hours} h`
}
