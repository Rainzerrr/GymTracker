import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { BackHeader } from '@shared/molecules/back-header'
import { PageTemplate } from '@shared/templates/page-template'
import { useGoBack } from '@shared/hooks/use-go-back'
import { ExercisePickerList } from '../../organisms/exercise-picker-list'

export const ExercisePickerPage = () => {
  const navigate = useNavigate()
  const { state } = useLocation()
  const { t } = useTranslation('seances')
  const goBack = useGoBack('/seances')

  return (
    <PageTemplate header={<BackHeader title={t('picker.headerTitle')} onBack={goBack} />}>
      <ExercisePickerList
        onSelect={(exercise) =>
          void navigate(`/seances/exercices/${exercise.id}/configurer`, { state })
        }
      />
    </PageTemplate>
  )
}
