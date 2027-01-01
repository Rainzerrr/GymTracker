import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { ExercisePlacement } from '../../molecules/exercise-placement'
import type { SessionExercise } from '../../types/session-exercise'
import { applyExerciseConfig, parseExerciseConfig } from '../../utils/exercise-config'
import { formatExerciseMeta } from '../../utils/format-exercise-meta'
import { getExerciseName } from '../../utils/get-exercise-name'
import { ExerciseConfigFields } from '../exercise-config-fields'

type ExerciseSettingsSheetProps = {
  exercises: SessionExercise[]
  exerciseIndex: number
  onChange: (exercises: SessionExercise[]) => void
  onRemove: () => void
  onClose: () => void
}

// Tout ce qu'on peut changer sur un exercice de la séance, y compris sa place : c'est
// l'équivalent au clic du glisser-déposer.
export const ExerciseSettingsSheet = ({
  exercises,
  exerciseIndex,
  onChange,
  onRemove,
  onClose,
}: ExerciseSettingsSheetProps) => {
  const { t } = useTranslation('seances')
  const exercise = exercises[exerciseIndex]
  const replaceExercise = (next: SessionExercise) =>
    onChange(exercises.map((item, index) => (index === exerciseIndex ? next : item)))

  return (
    <BottomSheet
      title={getExerciseName(exercise.libraryExerciseId, exercise.name)}
      subtitle={formatExerciseMeta(exercise.libraryExerciseId)}
      onClose={onClose}
    >
      <ExerciseConfigFields
        config={parseExerciseConfig(exercise.targetLabel, exercise.restLabel)}
        onChange={(config) => replaceExercise(applyExerciseConfig(exercise, config))}
      />
      <ExercisePlacement exercises={exercises} exerciseIndex={exerciseIndex} onChange={onChange} />
      <Button
        label={t('builder.remove')}
        icon="trash"
        variant="danger"
        fullWidth
        onClick={onRemove}
      />
    </BottomSheet>
  )
}
