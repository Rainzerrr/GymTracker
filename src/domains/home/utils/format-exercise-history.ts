import type { TFunction } from 'i18next'
import type { NextTarget, TargetSet } from '@domains/progression/utils/suggest-next-target'
import { formatNumber } from '@shared/utils/number/format-number'

type WeightGroup = { weight: number; reps: number[] }

// Séries consécutives à la même charge : « 80 kg × 8, 8, 7 / 85 kg × 6 ».
const groupByWeight = (sets: TargetSet[]): WeightGroup[] =>
  sets.reduce<WeightGroup[]>((groups, { weight, reps }) => {
    const last = groups.at(-1)

    return last?.weight === weight
      ? [...groups.slice(0, -1), { weight, reps: [...last.reps, reps] }]
      : [...groups, { weight, reps: [reps] }]
  }, [])

// Une série sans charge au milieu d'autres : « 8 reps », jamais « 0 kg × 8 ».
const formatWeightGroup = ({ weight, reps }: WeightGroup): string =>
  weight > 0 ? `${formatNumber(weight)} kg × ${reps.join(', ')}` : `${reps.join(', ')} reps`

export const formatLastSets = (t: TFunction<'home'>, sets: TargetSet[]): string => {
  const hasWeight = sets.some(({ weight }) => weight > 0)

  if (!hasWeight) {
    return t('preview.lastReps', { reps: sets.map(({ reps }) => reps).join(', ') })
  }

  const summary = groupByWeight(sets).map(formatWeightGroup).join(' / ')

  return t('preview.lastSets', { sets: summary })
}

const WEIGHTED_KEYS = {
  repeat: 'preview.target.repeat',
  'more-reps': 'preview.target.moreReps',
  'more-weight': 'preview.target.moreWeight',
  consolidate: 'preview.target.consolidate',
} as const

const BODYWEIGHT_KEYS = {
  repeat: 'preview.targetReps.repeat',
  'more-reps': 'preview.targetReps.moreReps',
  'more-weight': 'preview.targetReps.repeat',
  consolidate: 'preview.targetReps.repeat',
} as const

export const formatNextTarget = (
  t: TFunction<'home'>,
  { weight, reps, reason }: NextTarget,
  isBodyweight: boolean,
): string => {
  const key = isBodyweight ? BODYWEIGHT_KEYS[reason] : WEIGHTED_KEYS[reason]

  return t(key, { weight: formatNumber(weight), reps })
}
