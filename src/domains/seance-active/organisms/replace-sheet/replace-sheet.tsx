import { useTranslation } from 'react-i18next'
import type { LibraryExercise } from '@domains/seances/types/library-exercise'
import { getExerciseName } from '@domains/seances/utils/get-exercise-name'
import { ListRow } from '@shared/molecules/list-row'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useAlternatives } from '../../hooks/use-alternatives'
import { AlternativeRow } from '../../molecules/alternative-row'
import type { LiveExercise } from '../../types/live-session'
import { postponeExercise } from '../../utils/live-session/exercise-actions'

type ReplaceSheetProps = {
  exercise: LiveExercise
  onSelect: (replacement: LibraryExercise) => void
}

export const ReplaceSheet = ({ exercise, onSelect }: ReplaceSheetProps) => {
  const { t } = useTranslation('seanceActive')
  const { session, apply, openSheet, closeSheet } = useLiveSessionContext()
  const alternatives = useAlternatives(session, exercise)
  const name = getExerciseName(exercise.libraryExerciseId, exercise.name)

  const handlePostpone = () => {
    apply((current) => postponeExercise(current, exercise.id))
    closeSheet()
  }

  return (
    <BottomSheet
      title={t('replace.title')}
      subtitle={t('replace.subtitle', { name })}
      onClose={closeSheet}
    >
      {alternatives.map((alternative) => (
        <AlternativeRow
          key={alternative.id}
          exercise={alternative}
          onSelect={() => onSelect(alternative)}
        />
      ))}
      <ListRow
        variant="ghost"
        title={t('replace.search')}
        icon="search"
        onClick={() => openSheet({ kind: 'search', exerciseId: exercise.id })}
      />
      <ListRow
        variant="ghost"
        title={t('options.postpone.title')}
        subtitle={t('options.postpone.subtitle')}
        icon="timer"
        onClick={handlePostpone}
      />
    </BottomSheet>
  )
}
