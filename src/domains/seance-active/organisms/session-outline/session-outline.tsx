import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { useReorderableList } from '@domains/seances/hooks/use-reorderable-list'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import type { LiveExercise } from '../../types/live-session'
import { reorderGroups } from '../../utils/live-session/order-actions'
import { getCurrentExercise, groupExercises } from '../../utils/live-session/live-exercise'
import { ExerciseActions } from '../exercise-actions'
import { OutlineGroup } from '../outline-group'
import './session-outline.scss'

const getGroupId = (group: LiveExercise[]) => group[0].id

// Vue d'ensemble : l'ordre, l'avancement, et tout ce qu'on peut changer en cours de route.
export const SessionOutline = () => {
  const { t } = useTranslation('seanceActive')
  const { session, apply, openSheet } = useLiveSessionContext()
  const groups = groupExercises(session.exercises)
  const { draggingId, dragOffset, registerItemRef, handlePointerDown } = useReorderableList({
    items: groups,
    getId: getGroupId,
    onReorder: (nextGroups) => apply((current) => reorderGroups(current, nextGroups)),
  })
  const doneSets = session.exercises.reduce((total, { sets }) => total + sets.length, 0)
  const totalSets = session.exercises.reduce((total, { setCount }) => total + setCount, 0)

  return (
    <div className="session-outline">
      <ScreenTitle
        title={t('outline.title')}
        subtitle={t('outline.progress', { count: doneSets, total: totalSets })}
      />
      <ul className="session-outline__list">
        {groups.map((group) => (
          <li
            key={getGroupId(group)}
            ref={registerItemRef(getGroupId(group))}
            style={
              getGroupId(group) === draggingId ? { translate: `0 ${dragOffset}px` } : undefined
            }
          >
            <OutlineGroup exercises={group} onDragStart={handlePointerDown(getGroupId(group))} />
          </li>
        ))}
      </ul>
      <Button
        label={t('outline.addExercise')}
        icon="plus"
        variant="dashed"
        fullWidth
        onClick={() => openSheet({ kind: 'search', exerciseId: null })}
      />
      <div className="session-outline__actions">
        <ExerciseActions exercise={getCurrentExercise(session)} />
      </div>
    </div>
  )
}
