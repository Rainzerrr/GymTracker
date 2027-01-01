import { useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import { Panel } from '@shared/atoms/panel'
import { ActionButton } from '@shared/molecules/action-button'
import { BackHeader } from '@shared/molecules/back-header'
import { PageTemplate } from '@shared/templates/page-template'
import { useAppSettings } from '@domains/reglages/hooks/use-app-settings'
import { getLibraryExercise } from '../../hooks/use-exercise-library'
import { useGoBack } from '@shared/hooks/use-go-back'
import { useSessionDraft } from '../../hooks/use-session-draft'
import { ExerciseHero } from '../../molecules/exercise-hero'
import { ExerciseConfigFields } from '../../organisms/exercise-config-fields'
import { createSessionExercise } from '../../utils/create-session-exercise'
import { DEFAULT_EXERCISE_CONFIG } from '../../utils/exercise-config'
import { parseRestSeconds } from '../../utils/parse-rest-seconds'

type ConfigRelayState = { returnTo?: string } | null

export const ExerciseConfigPage = () => {
  const { libraryExerciseId = '' } = useParams<{ libraryExerciseId: string }>()
  const navigate = useNavigate()
  const goBack = useGoBack('/seances/exercices')
  const { t } = useTranslation('seances')
  const { settings } = useAppSettings()
  const returnTo = (useLocation().state as ConfigRelayState)?.returnTo ?? ''
  const { draft, exists, setExercises } = useSessionDraft(returnTo)
  const [config, setConfig] = useState({
    ...DEFAULT_EXERCISE_CONFIG,
    restSeconds: parseRestSeconds(settings.defaultRest),
  })
  const isSubmitted = useRef(false)

  const libraryExercise = getLibraryExercise(libraryExerciseId)

  if (!libraryExercise || !exists) {
    return <Navigate to="/seances" replace />
  }

  // Retour direct à la séance, par-dessus la bibliothèque. Un double appui n'ajoute qu'une fois.
  const handleSubmit = () => {
    if (isSubmitted.current) {
      return
    }

    isSubmitted.current = true
    setExercises([...draft.exercises, createSessionExercise(libraryExercise, config)])
    void navigate(-2)
  }

  const submitLabel = draft.name ? t('config.submit', { name: draft.name }) : t('config.submitNew')

  return (
    <PageTemplate
      header={<BackHeader onBack={goBack} />}
      footer={<ActionButton icon="plus" label={submitLabel} onClick={handleSubmit} />}
    >
      <ExerciseHero exercise={libraryExercise} />
      <Panel>
        <ExerciseConfigFields config={config} onChange={setConfig} />
      </Panel>
    </PageTemplate>
  )
}
