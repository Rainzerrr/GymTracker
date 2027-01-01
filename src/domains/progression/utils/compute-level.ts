import i18n from '@shared/i18n/i18n'

// Au-delà, le niveau monte encore mais garde le dernier titre
const LAST_TITLED_LEVEL = 10

const getLevelTitle = (level: number): string =>
  i18n.t(`levels.${Math.min(level, LAST_TITLED_LEVEL)}`, { ns: 'progression' })

const xpRequiredForLevel = (level: number): number => 300 + (level - 1) * 150

export type LevelResult = {
  level: number
  levelTitle: string
  currentXp: number
  xpToNextLevel: number
}

export const computeLevel = (totalXp: number): LevelResult => {
  let level = 1
  let remaining = totalXp

  while (remaining >= xpRequiredForLevel(level)) {
    remaining -= xpRequiredForLevel(level)
    level += 1
  }

  return {
    level,
    levelTitle: getLevelTitle(level),
    currentXp: remaining,
    xpToNextLevel: xpRequiredForLevel(level),
  }
}
