import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { Icon } from '@shared/atoms/icon'
import './exercise-picker-empty.scss'

type ExercisePickerEmptyProps = {
  onReset: () => void
}

export const ExercisePickerEmpty = ({ onReset }: ExercisePickerEmptyProps) => {
  const { t } = useTranslation('seances')

  return (
    <div className="exercise-picker-empty" aria-live="polite">
      <span className="exercise-picker-empty__icon">
        <Icon name="search" />
      </span>
      <p className="exercise-picker-empty__title">{t('picker.emptyTitle')}</p>
      <p className="exercise-picker-empty__hint">{t('picker.emptyHint')}</p>
      <Button label={t('picker.reset')} variant="surface" onClick={onReset} />
    </div>
  )
}
