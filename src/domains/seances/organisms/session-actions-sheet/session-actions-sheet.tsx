import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { ConfirmAction } from '@shared/molecules/confirm-action'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import './session-actions-sheet.scss'

type SessionActionsSheetProps = {
  name: string
  position: number
  count: number
  onMove: (direction: -1 | 1) => void
  onDuplicate: () => void
  onRemove: () => void
  onClose: () => void
}

export const SessionActionsSheet = ({
  name,
  position,
  count,
  onMove,
  onDuplicate,
  onRemove,
  onClose,
}: SessionActionsSheetProps) => {
  const { t } = useTranslation('seances')
  const { t: tCommon } = useTranslation('common')

  return (
    <BottomSheet title={name} subtitle={t('place.hint', { position, count })} onClose={onClose}>
      <div className="session-actions-sheet__moves">
        <Button
          label={t('place.up')}
          variant="surface"
          fullWidth
          disabled={position === 1}
          onClick={() => onMove(-1)}
        />
        <Button
          label={t('place.down')}
          variant="surface"
          fullWidth
          disabled={position === count}
          onClick={() => onMove(1)}
        />
      </div>
      <Button
        label={t('order.duplicate')}
        icon="copy"
        variant="surface"
        fullWidth
        onClick={onDuplicate}
      />
      <ConfirmAction
        triggerLabel={t('order.remove')}
        warning={t('order.removeWarning')}
        cancelLabel={t('order.keep')}
        confirmLabel={tCommon('actions.delete')}
        onConfirm={onRemove}
      />
    </BottomSheet>
  )
}
