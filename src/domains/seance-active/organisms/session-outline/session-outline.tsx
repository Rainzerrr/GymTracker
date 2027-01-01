import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { useDragReorder } from '@domains/seances/hooks/use-drag-reorder'
import { SortableItem } from '@domains/seances/molecules/sortable-item'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { moveGroup } from '../../utils/live-session/order-actions'
import { getCurrentExercise, groupExercises } from '../../utils/live-session/live-exercise'
import { ExerciseActions } from '../exercise-actions'
import { OutlineGroup } from '../outline-group'
import './session-outline.scss'

// Vue d'ensemble : l'ordre, l'avancement, et tout ce qu'on peut changer en cours de route.
export const SessionOutline = () => {
  const { t } = useTranslation('seanceActive')
  const { session, apply, openSheet } = useLiveSessionContext()
  const groups = groupExercises(session.exercises)
  const move = (from: number, to: number) => apply((current) => moveGroup(current, from, to))
  const { getItemProps, getHandleProps } = useDragReorder({
    onMove: move,
    onStep: (index, direction) => move(index, index + direction),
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
        {groups.map((group, index) => (
          <SortableItem key={group[0].id} {...getItemProps(index)}>
            <OutlineGroup exercises={group} handleProps={getHandleProps(index)} />
          </SortableItem>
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
