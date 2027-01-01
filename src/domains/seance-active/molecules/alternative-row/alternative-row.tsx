import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import { getEquipmentLabel } from '@domains/seances/utils/get-equipment-label'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { IconButton } from '@shared/atoms/icon-button'
import { ListRow } from '@shared/molecules/list-row'
import { useExerciseHistory } from '../../hooks/use-exercise-history'
import { formatSet } from '../../utils/format-set'

type AlternativeRowProps = {
  exercise: LibraryExercise
  onSelect: () => void
}

export const AlternativeRow = ({ exercise, onSelect }: AlternativeRowProps) => {
  const { t } = useTranslation('seanceActive')
  const { lastSetsFor } = useExerciseHistory()
  const name = getExerciseName(exercise.id, exercise.name)
  const [lastSet] = lastSetsFor(exercise.id) ?? []
  const historyLabel = lastSet
    ? t('lastTime', { set: formatSet(t, lastSet) })
    : t('replace.neverDone')

  return (
    <ListRow
      title={name}
      subtitle={`${getEquipmentLabel(exercise.equipment)}, ${historyLabel}`}
      leading={<ExerciseThumbnail exerciseId={exercise.id} />}
      action={
        <IconButton
          icon="swap"
          size="sm"
          variant="accent"
          label={t('replace.choose', { name })}
          onClick={onSelect}
        />
      }
      onClick={onSelect}
    />
  )
}
