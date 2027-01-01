import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { Panel } from '@shared/atoms/panel'
import { ActionButton } from '@shared/molecules/action-button'
import { ValuePicker } from '@shared/molecules/value-picker'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { MAX_BODY_WEIGHT_KG, MIN_BODY_WEIGHT_KG } from '../../hooks/use-body-weight'
import { WeightHistoryRow } from '../../molecules/weight-history-row'
import { computeWeightDeltas } from '../../utils/body-weight-history'
import type { BodyWeightSheetProps } from './body-weight-sheet.types'
import './body-weight-sheet.scss'

const WEIGHT_STEP_KG = 0.1
const VISIBLE_ENTRIES = 5

export const BodyWeightSheet = ({
  bodyWeightKg,
  history,
  onRecord,
  onRemoveEntry,
  onClose,
}: BodyWeightSheetProps) => {
  const { t } = useTranslation('profil')
  const [weight, setWeight] = useState(bodyWeightKg)
  const [isHistoryOpen, setIsHistoryOpen] = useState(false)
  const deltas = computeWeightDeltas(history)
  const rows = history.map((entry, index) => ({ entry, delta: deltas[index] })).reverse()
  const visibleRows = isHistoryOpen ? rows : rows.slice(0, VISIBLE_ENTRIES)

  const record = () => {
    onRecord(weight)
    onClose()
  }

  return (
    <BottomSheet
      title={t('bodyWeight.sheetTitle')}
      subtitle={t('bodyWeight.purpose')}
      onClose={onClose}
    >
      <ValuePicker
        label={t('bodyWeight.label')}
        hint="kg"
        value={weight}
        step={WEIGHT_STEP_KG}
        min={MIN_BODY_WEIGHT_KG}
        max={MAX_BODY_WEIGHT_KG}
        onChange={setWeight}
      />
      <ActionButton icon="check" label={t('bodyWeight.record')} onClick={record} />
      {rows.length > 0 && (
        <Panel variant="solid">
          <h3 className="body-weight-sheet__title">{t('bodyWeight.history')}</h3>
          <ul>
            {visibleRows.map(({ entry, delta }) => (
              <WeightHistoryRow
                key={entry.recordedAt}
                entry={entry}
                delta={delta}
                onRemove={() => onRemoveEntry(entry.recordedAt)}
              />
            ))}
          </ul>
          {visibleRows.length < rows.length && (
            <Button
              label={t('bodyWeight.showAll', { count: rows.length })}
              variant="wash"
              fullWidth
              onClick={() => setIsHistoryOpen(true)}
            />
          )}
        </Panel>
      )}
    </BottomSheet>
  )
}
