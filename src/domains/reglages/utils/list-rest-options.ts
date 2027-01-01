import { parseRestSeconds } from '@domains/seances/utils/parse-rest-seconds'

// Écriture lue par parseRestSeconds.
const REST_VALUES = ['60s', '75s', '90s', '2min', '3min']

// « 75 s », « 2 min », « 2:30 » : assez court pour tenir dans la roue, identique dans toutes les
// langues.
const formatShortRest = (totalSeconds: number): string => {
  if (totalSeconds < 120) {
    return `${totalSeconds} s`
  }

  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return seconds === 0 ? `${minutes} min` : `${minutes}:${String(seconds).padStart(2, '0')}`
}

// Une durée déjà enregistrée qui n'est plus proposée (2 min 30) garde sa place dans la roue.
export const listRestOptions = (currentRest: string): { value: string; label: string }[] =>
  [...new Set([...REST_VALUES, currentRest])]
    .map((value) => ({ value, seconds: parseRestSeconds(value) }))
    .sort((first, second) => first.seconds - second.seconds)
    .map(({ value, seconds }) => ({ value, label: formatShortRest(seconds) }))
