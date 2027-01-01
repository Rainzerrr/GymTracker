import { useTranslation } from 'react-i18next'
import type { IconName } from '@shared/atoms/icon'
import { ListRow } from '@shared/molecules/list-row'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseDetails } from '../../hooks/use-exercise-details'
import type { LiveSession } from '../../types/live-session'
import { canPostpone, postponeExercise } from '../../utils/live-session/exercise-actions'
import { getCurrentExercise, isExerciseComplete } from '../../utils/live-session/live-exercise'
import {
  canRemoveSet,
  removeSet,
  skipExercise,
  skipSet,
} from '../../utils/live-session/set-actions'

type Option = { key: string; icon: IconName; isAvailable: boolean; onSelect: () => void }

// Imprévus sur l'exercice en cours.
export const OptionsSheet = () => {
  const { t } = useTranslation('seanceActive')
  const { session, apply, openSheet, closeSheet } = useLiveSessionContext()
  const exercise = getCurrentExercise(session)
  const { name } = useExerciseDetails(exercise)
  const isPending = !isExerciseComplete(exercise)

  const applyAndClose = (change: (current: LiveSession) => LiveSession) => () => {
    apply(change)
    closeSheet()
  }

  const options: Option[] = [
    {
      key: 'replace',
      icon: 'swap',
      isAvailable: isPending,
      onSelect: () => openSheet({ kind: 'replace', exerciseId: exercise.id }),
    },
    {
      key: 'postpone',
      icon: 'timer',
      isAvailable: isPending && canPostpone(session, exercise.id),
      onSelect: applyAndClose((current) => postponeExercise(current, exercise.id)),
    },
    {
      key: exercise.note ? 'editNote' : 'note',
      icon: 'pencil',
      isAvailable: true,
      onSelect: () => openSheet({ kind: 'note', exerciseId: exercise.id }),
    },
    {
      key: 'skipSet',
      icon: 'skip',
      isAvailable: isPending,
      onSelect: applyAndClose(skipSet),
    },
    {
      key: 'removeSet',
      icon: 'minus',
      isAvailable: canRemoveSet(session, exercise.id),
      onSelect: applyAndClose((current) => removeSet(current, exercise.id)),
    },
    {
      key: 'skipExercise',
      icon: 'right',
      isAvailable: isPending,
      onSelect: applyAndClose(skipExercise),
    },
  ]

  return (
    <BottomSheet title={name} onClose={closeSheet}>
      {options
        .filter(({ isAvailable }) => isAvailable)
        .map(({ key, icon, onSelect }) => (
          <ListRow
            key={key}
            title={t(`options.${key}.title`)}
            subtitle={t(`options.${key}.subtitle`)}
            icon={icon}
            onClick={onSelect}
          />
        ))}
    </BottomSheet>
  )
}
