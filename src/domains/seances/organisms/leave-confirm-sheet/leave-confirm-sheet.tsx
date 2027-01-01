import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'

type LeaveConfirmSheetProps = {
  canSave: boolean
  onSave: () => void
  onDiscard: () => void
  onStay: () => void
}

export const LeaveConfirmSheet = ({
  canSave,
  onSave,
  onDiscard,
  onStay,
}: LeaveConfirmSheetProps) => {
  const { t } = useTranslation('seances')
  const { t: tCommon } = useTranslation('common')

  return (
    <BottomSheet
      title={t('leave.title')}
      subtitle={t('leave.message')}
      closesOnBack={false}
      onClose={onStay}
    >
      {canSave && <Button label={tCommon('actions.save')} fullWidth onClick={onSave} />}
      <Button label={t('leave.stay')} variant="surface" fullWidth onClick={onStay} />
      <Button label={t('leave.discard')} variant="danger" fullWidth onClick={onDiscard} />
    </BottomSheet>
  )
}
