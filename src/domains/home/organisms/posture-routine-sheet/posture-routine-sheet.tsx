import { useTranslation } from 'react-i18next'
import { ActionButton } from '@shared/molecules/action-button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import type { PostureChecklistState } from '../../hooks/use-posture-checklist'
import { PostureChecklist } from '../../molecules/posture-checklist'

type PostureRoutineSheetProps = {
  posture: PostureChecklistState
  onClose: () => void
}

export const PostureRoutineSheet = ({ posture, onClose }: PostureRoutineSheetProps) => {
  const { t } = useTranslation('home')
  const { steps, isValidated, toggleStep, validate } = posture

  const handleValidate = () => {
    validate()
    onClose()
  }

  return (
    <BottomSheet title={t('posture.title')} onClose={onClose}>
      <PostureChecklist steps={steps} isValidated={isValidated} onToggleStep={toggleStep} />
      {!isValidated && (
        <ActionButton icon="check" label={t('posture.validate')} onClick={handleValidate} />
      )}
    </BottomSheet>
  )
}
