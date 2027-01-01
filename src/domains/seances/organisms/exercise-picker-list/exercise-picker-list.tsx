import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { ListRow } from '@shared/molecules/list-row'
import { useExerciseLibrary } from '../../hooks/use-exercise-library'
import { useLastSets } from '../../hooks/use-last-sets'
import { ExercisePickerEmpty } from '../../molecules/exercise-picker-empty'
import { ExerciseThumbnail } from '../../molecules/exercise-thumbnail'
import { MuscleFilters } from '../../molecules/muscle-filters'
import { SearchField } from '../../molecules/search-field'
import { formatLastSet } from '../../utils/format-last-set'
import { getEquipmentLabel } from '../../utils/get-equipment-label'
import { getExerciseName } from '../../utils/get-exercise-name'
import type { ExercisePickerListProps } from './exercise-picker-list.types'
import './exercise-picker-list.scss'

// Bibliothèque d'exercices autonome : s'utilise telle quelle dans une page ou dans une feuille.
export const ExercisePickerList = ({
  onSelect,
  initialMuscleGroup,
  actionIcon = 'plus',
}: ExercisePickerListProps) => {
  const { t } = useTranslation('seances')
  const { totalCount, results, search, setSearch, muscleFilter, setMuscleFilter } =
    useExerciseLibrary(initialMuscleGroup)
  const { getLastSet } = useLastSets()

  const reset = () => {
    setSearch('')
    setMuscleFilter('all')
  }

  return (
    <div className="exercise-picker-list">
      <SearchField
        value={search}
        placeholder={t('picker.searchPlaceholder', { count: totalCount })}
        onChange={setSearch}
      />
      <MuscleFilters value={muscleFilter} onChange={setMuscleFilter} />
      {results.length === 0 && <ExercisePickerEmpty onReset={reset} />}
      <ul className="exercise-picker-list__results">
        {results.map((exercise) => (
          <li key={exercise.id}>
            <ListRow
              leading={<ExerciseThumbnail exerciseId={exercise.id} />}
              title={getExerciseName(exercise.id, exercise.name)}
              subtitle={`${getEquipmentLabel(exercise.equipment)}, ${formatLastSet(getLastSet(exercise.id))}`}
              trailing={
                <span className="exercise-picker-list__action">
                  <Icon name={actionIcon} />
                </span>
              }
              onClick={() => onSelect(exercise)}
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
