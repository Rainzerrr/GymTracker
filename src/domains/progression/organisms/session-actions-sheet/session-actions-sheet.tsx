import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { ConfirmAction } from '@shared/molecules/confirm-action'
import { BottomSheet } from '@shared/organisms/bottom-sheet'

type SessionActionsSheetProps = {
  name: string
  onCorrect: () => void
  onDelete: () => void
  onClose: () => void
}

export const SessionActionsSheet = ({
  name,
  onCorrect,
  onDelete,
  onClose,
}: SessionActionsSheetProps) => {
  const { t } = useTranslation('progression')
  const { t: tCommon } = useTranslation('common')

  return (
    <BottomSheet title={name} onClose={onClose}>
      <Button
        label={t('sessionDetail.correct')}
        icon="pencil"
        variant="surface"
        fullWidth
        onClick={onCorrect}
      />
      <ConfirmAction
        triggerLabel={t('sessionDetail.delete.trigger')}
        warning={t('sessionDetail.delete.warning')}
        cancelLabel={t('sessionDetail.delete.cancel')}
        confirmLabel={tCommon('actions.delete')}
        onConfirm={onDelete}
      />
    </BottomSheet>
  )
}
