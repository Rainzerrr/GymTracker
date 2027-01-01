import { formatNumber } from '@shared/utils/number/format-number'

type PerformedSet = { weight: number; reps: number }

// Séries d'une séance regroupées par charge : « 24 × 10, 10, 9 » ou « 24 × 10 / 20 × 12, 11 ».
// Sans charge, il ne reste que les répétitions.
export const formatSetSummary = (sets: PerformedSet[]): string => {
  const groups = sets.reduce<{ weight: number; reps: number[] }[]>((all, set) => {
    const last = all.at(-1)

    if (last?.weight === set.weight) {
      last.reps.push(set.reps)
    } else {
      all.push({ weight: set.weight, reps: [set.reps] })
    }

    return all
  }, [])

  return groups
    .map(({ weight, reps }) =>
      weight > 0 ? `${formatNumber(weight)} × ${reps.join(', ')}` : reps.join(', '),
    )
    .join(' / ')
}
