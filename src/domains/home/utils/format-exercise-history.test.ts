import type { TFunction } from 'i18next'
import { describe, expect, it } from 'vitest'
import { formatLastSets, formatNextTarget } from './format-exercise-history'

const t = ((key: string, values: object) =>
  `${key} ${JSON.stringify(values)}`) as unknown as TFunction<'home'>

describe('formatLastSets', () => {
  it('regroupe les séries faites à la même charge', () => {
    const sets = [
      { weight: 80, reps: 8, rir: null },
      { weight: 80, reps: 7, rir: null },
      { weight: 85, reps: 6, rir: null },
    ]

    expect(formatLastSets(t, sets)).toBe('preview.lastSets {"sets":"80 kg × 8, 7 / 85 kg × 6"}')
  })

  it('n’affiche pas de charge nulle au milieu de séries lestées', () => {
    const sets = [
      { weight: 0, reps: 8, rir: null },
      { weight: 10, reps: 6, rir: null },
    ]

    expect(formatLastSets(t, sets)).toBe('preview.lastSets {"sets":"8 reps / 10 kg × 6"}')
  })

  it('ne parle que de répétitions sans charge', () => {
    expect(formatLastSets(t, [{ weight: 0, reps: 12, rir: null }])).toBe(
      'preview.lastReps {"reps":"12"}',
    )
  })
})

describe('formatNextTarget', () => {
  it('ne propose pas de monter la charge au poids du corps', () => {
    const target = { weight: 0, reps: 10, reason: 'more-weight' } as const

    expect(formatNextTarget(t, target, true)).toContain('preview.targetReps.repeat')
    expect(formatNextTarget(t, target, false)).toContain('preview.target.moreWeight')
  })
})
