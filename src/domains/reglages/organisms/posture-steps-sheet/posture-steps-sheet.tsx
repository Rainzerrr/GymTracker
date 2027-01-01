import { useTranslation } from 'react-i18next'
import { IconButton } from '@shared/atoms/icon-button'
import { ConfirmAction } from '@shared/molecules/confirm-action'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { usePostureStepsEditor } from '../../hooks/use-posture-steps-editor'
import { PostureStepField } from '../../molecules/posture-step-field'
import './posture-steps-sheet.scss'

type PostureStepsSheetProps = {
  steps: string[]
  onChange: (steps: string[]) => void
  onReset: () => void
  onClose: () => void
}

export const PostureStepsSheet = ({
  steps,
  onChange,
  onReset,
  onClose,
}: PostureStepsSheetProps) => {
  const { t } = useTranslation('reglages')
  const editor = usePostureStepsEditor({ steps, onChange, onClose })

  return (
    <BottomSheet
      title={t('posture.stepsLabel')}
      subtitle={t('posture.stepsHint')}
      onClose={editor.close}
    >
      <ol className="posture-steps-sheet__list">
        {steps.map((step, index) => (
          <li key={index}>
            <PostureStepField
              label={t('posture.stepName', { number: index + 1 })}
              value={step}
              placeholder={t('posture.stepPlaceholder')}
              onChange={(value) => editor.updateStep(index, value)}
              onSubmit={editor.addStep}
              action={
                <IconButton
                  icon="trash"
                  label={t('posture.removeStep', { number: index + 1 })}
                  variant="quiet"
                  size="sm"
                  onClick={() => editor.removeStep(index)}
                />
              }
            />
          </li>
        ))}
      </ol>
      <PostureStepField
        isNew
        label={t('posture.newStep')}
        value={editor.newStep}
        placeholder={t('posture.newStep')}
        onChange={editor.setNewStep}
        onSubmit={editor.addStep}
        action={
          <IconButton
            icon="plus"
            label={t('posture.addStep')}
            variant="accent"
            size="sm"
            disabled={editor.newStep.trim() === ''}
            onClick={editor.addStep}
          />
        }
      />
      <ConfirmAction
        triggerLabel={t('posture.reset.trigger')}
        triggerVariant="surface"
        warning={t('posture.reset.warning')}
        cancelLabel={t('posture.reset.cancel')}
        confirmLabel={t('posture.reset.confirm')}
        onConfirm={onReset}
      />
    </BottomSheet>
  )
}
