import i18n from '@shared/i18n/i18n'

export const formatNumber = (value: number, maximumFractionDigits = 2): string =>
  value.toLocaleString(i18n.language, { maximumFractionDigits })

// Accepte la virgule des claviers français. `null` si la saisie n'est pas un nombre positif.
export const parseDecimal = (text: string): number | null => {
  const normalized = text.trim().replace(',', '.')
  const value = Number(normalized)

  return normalized === '' || Number.isNaN(value) || value < 0 ? null : value
}
