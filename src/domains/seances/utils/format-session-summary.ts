import i18n from '@shared/i18n/i18n'

// « 4 exercices, 52 min »
export const formatSessionSummary = (exerciseCount: number, minutes: number): string => {
  const exercises = i18n.t('exerciseCount', { ns: 'seances', count: exerciseCount })

  return minutes > 0
    ? `${exercises}, ${i18n.t('minutes', { ns: 'seances', count: minutes })}`
    : exercises
}
