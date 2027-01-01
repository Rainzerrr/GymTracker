import { useTranslation } from 'react-i18next'
import './exercise-picker-empty.scss'

export const ExercisePickerEmpty = () => {
  const { t } = useTranslation('seances')

  return (
    <div className="exercise-picker-empty" aria-live="polite">
      <p className="exercise-picker-empty__title">{t('picker.emptyTitle')}</p>
      <p className="exercise-picker-empty__hint">{t('picker.emptyHint')}</p>
    </div>
  )
}
