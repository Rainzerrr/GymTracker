import i18n from '@shared/i18n/i18n'
import { parseRepRange } from './parse-rep-range'
import { parseRestSeconds } from './parse-rest-seconds'
import { parseSetCount } from './parse-set-count'

// « 3 × 8-12 », « 3 × max » : l'objectif enregistré, remis en forme dans la langue de l'app.
export const formatTarget = (targetLabel: string): string => {
  const repRange = parseRepRange(targetLabel)
  const sets = parseSetCount(targetLabel)

  if (!repRange) {
    return `${sets} × max`
  }

  const reps = repRange.min === repRange.max ? `${repRange.min}` : `${repRange.min}-${repRange.max}`

  return `${sets} × ${reps}`
}

// 75 → « 75 s », 120 → « 2 min », 150 → « 2 min 30 ».
export const formatRestSeconds = (totalSeconds: number): string => {
  if (totalSeconds < 120) {
    return `${totalSeconds} s`
  }

  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return seconds === 0 ? `${minutes} min` : `${minutes} min ${seconds}`
}

// « 2:30 » : assez court pour tenir dans une roue de choix.
export const formatShortRest = (totalSeconds: number): string =>
  formatRestSeconds(totalSeconds).replace(
    / min (\d+)/,
    (_match, seconds) => `:${seconds.padStart(2, '0')}`,
  )

export const formatRest = (restLabel: string): string =>
  i18n.t('restAmount', { ns: 'seances', duration: formatRestSeconds(parseRestSeconds(restLabel)) })
