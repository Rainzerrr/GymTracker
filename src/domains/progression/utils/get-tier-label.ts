import i18n from '@shared/i18n/i18n'
import type { Tier } from '../types/tier'

export const getTierLabel = (tier: Tier): string => i18n.t(`tiers.${tier}`, { ns: 'progression' })
