import { useTranslation } from 'react-i18next'
import { IconButton } from '@shared/atoms/icon-button'
import { formatShortDateLabel } from '@shared/utils/date/format-date-label'
import { formatNumber } from '@shared/utils/number/format-number'
import type { BodyWeightEntry } from '../../utils/body-weight-history'
import './weight-history-row.scss'

type WeightHistoryRowProps = {
  entry: BodyWeightEntry
  // Écart avec la pesée précédente, absent pour la première
  delta: number | null
  onRemove: () => void
}

export const WeightHistoryRow = ({ entry, delta, onRemove }: WeightHistoryRowProps) => {
  const { t } = useTranslation('profil')
  const date = formatShortDateLabel(entry.recordedAt)

  return (
    <li className="weight-history-row">
      <span className="weight-history-row__date">{date}</span>
      {delta !== null && delta !== 0 && (
        <span className="weight-history-row__delta">{t('bodyWeight.delta', { value: delta })}</span>
      )}
      <span className="weight-history-row__value">
        {t('bodyWeight.entryValue', { value: formatNumber(entry.kg) })}
      </span>
      <IconButton
        icon="trash"
        label={t('bodyWeight.removeEntry', { date })}
        variant="quiet"
        size="sm"
        onClick={onRemove}
      />
    </li>
  )
}
