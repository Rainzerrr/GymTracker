import { useTranslation } from 'react-i18next'
import { ListRow } from '@shared/molecules/list-row'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { DragHandle } from '../../atoms/drag-handle'
import { useDragReorder } from '../../hooks/use-drag-reorder'
import { SessionThumbnail } from '../../molecules/session-thumbnail'
import { SortableItem } from '../../molecules/sortable-item'
import type { WorkoutSession } from '../../types/workout-session'
import './session-order-sheet.scss'

type SessionOrderSheetProps = {
  sessions: WorkoutSession[]
  onMove: (from: number, to: number) => void
  onSelect: (sessionId: string) => void
  onClose: () => void
}

export const SessionOrderSheet = ({
  sessions,
  onMove,
  onSelect,
  onClose,
}: SessionOrderSheetProps) => {
  const { t } = useTranslation('seances')
  const { getItemProps, getHandleProps } = useDragReorder({
    onMove,
    onStep: (index, direction) => onMove(index, index + direction),
  })

  return (
    <BottomSheet title={t('menu.reorder')} subtitle={t('builder.hint')} onClose={onClose}>
      <ul className="session-order-sheet">
        {sessions.map(({ id, name, imageUrl, exercises }, index) => (
          <SortableItem key={id} {...getItemProps(index)}>
            <ListRow
              leading={<SessionThumbnail imageUrl={imageUrl} />}
              title={name}
              subtitle={t('exerciseCount', { count: exercises.length })}
              action={<DragHandle label={t('builder.move', { name })} {...getHandleProps(index)} />}
              onClick={() => onSelect(id)}
            />
          </SortableItem>
        ))}
      </ul>
    </BottomSheet>
  )
}
