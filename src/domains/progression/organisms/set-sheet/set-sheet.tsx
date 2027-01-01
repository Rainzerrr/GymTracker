import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { RirSelector } from '@domains/seance-active/molecules/rir-selector'
import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import { Button } from '@shared/atoms/button'
import { ActionButton } from '@shared/molecules/action-button'
import { ValuePicker } from '@shared/molecules/value-picker'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { formatSetSummary } from '../../utils/format-set-summary'

type SetSheetProps = {
  number: number
  exerciseName: string
  initialSet: SetLogEntry
  isBodyweight: boolean
  weightIncrement: number
  onSave: (set: SetLogEntry) => void
  onDelete: () => void
  onClose: () => void
}

// Correction d'une série déjà faite.
export const SetSheet = ({
  number,
  exerciseName,
  initialSet,
  isBodyweight,
  weightIncrement,
  onSave,
  onDelete,
  onClose,
}: SetSheetProps) => {
  const { t } = useTranslation('progression')
  const { t: tCommon } = useTranslation('common')
  const [set, setSet] = useState(initialSet)
  const update = (patch: Partial<SetLogEntry>) => setSet((current) => ({ ...current, ...patch }))

  return (
    <BottomSheet
      title={t('setSheet.title', { number })}
      subtitle={exerciseName}
      action={
        <Button label={tCommon('actions.delete')} variant="danger" size="sm" onClick={onDelete} />
      }
      onClose={onClose}
    >
      {!isBodyweight && (
        <ValuePicker
          label={t('setSheet.weight')}
          hint={t('unitNames.kg')}
          value={set.weight}
          step={weightIncrement}
          onChange={(weight) => update({ weight })}
        />
      )}
      <ValuePicker
        label={t('setSheet.reps')}
        value={set.reps}
        min={1}
        onChange={(reps) => update({ reps })}
      />
      <RirSelector value={set.rir} onChange={(rir) => update({ rir })} />
      <ActionButton
        label={t('setSheet.save')}
        icon="check"
        detail={formatSetSummary([set])}
        onClick={() => onSave(set)}
      />
    </BottomSheet>
  )
}
