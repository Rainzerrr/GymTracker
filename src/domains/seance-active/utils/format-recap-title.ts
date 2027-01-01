import type { TFunction } from 'i18next'

export const formatRecapTitle = (
  t: TFunction<'seanceActive'>,
  recordCount: number,
  tierUpCount: number,
): string => {
  if (recordCount > 0) {
    return t('recap.title.record', { count: recordCount })
  }

  return t(tierUpCount > 0 ? 'recap.title.tierUp' : 'recap.title.default')
}
