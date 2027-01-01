import { formatNumber } from '@shared/utils/number/format-number'

export const formatProgressValue = (value: number, unit: string): string => {
  const formattedNumber = formatNumber(value, 1)

  return `${formattedNumber} ${unit}`
}
