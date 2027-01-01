import type { TFunction } from 'i18next'
import type { SessionChanges } from './live-session/session-changes'

const CHANGE_KINDS = [
  'addedSets',
  'removedSets',
  'addedExercises',
  'removedExercises',
  'replacedExercises',
  'reordered',
  'supersets',
] as const

// « 1 série ajoutée, 1 exercice remplacé »
export const formatChanges = (t: TFunction<'seanceActive'>, changes: SessionChanges): string =>
  CHANGE_KINDS.filter((kind) => changes[kind] > 0)
    .map((kind) => t(`proposal.${kind}`, { count: changes[kind] }))
    .join(', ')
