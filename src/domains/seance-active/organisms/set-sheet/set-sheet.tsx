import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TextAction } from '@shared/atoms/text-action'
import { ActionButton } from '@shared/molecules/action-button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import type { SetLogEntry } from '../../types/set-log-entry'
import { formatSet } from '../../utils/format-set'
import { SetFields } from '../set-fields'

type SetSheetProps = {
  number: number
  exerciseName: string
  initialSet: SetLogEntry
  isBodyweight: boolean
  weightIncrement: number
  onSave: (set: SetLogEntry) => void
  // Absent pour une série pas encore ajoutée
  onDelete?: () => void
  onClose: () => void
}

// Correction d'une série déjà faite, pendant la séance ou dans l'historique.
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
  const { t } = useTranslation('seanceActive')
  const [set, setSet] = useState(initialSet)
  const deleteAction = onDelete && (
    <TextAction label={t('set.delete')} variant="danger" onClick={onDelete} />
  )

  return (
    <BottomSheet
      title={t('set.title', { number })}
      subtitle={exerciseName}
      action={deleteAction}
      onClose={onClose}
    >
      <SetFields
        value={set}
        isBodyweight={isBodyweight}
        weightIncrement={weightIncrement}
        onChange={(patch) => setSet((current) => ({ ...current, ...patch }))}
      />
      <ActionButton
        label={t('set.save')}
        icon="check"
        detail={formatSet(t, set)}
        onClick={() => onSave(set)}
      />
    </BottomSheet>
  )
}
