import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { Thumbnail } from '@shared/atoms/thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { SessionThumbnail } from '../../molecules/session-thumbnail'
import type { WeekPlanDay } from '../../hooks/use-week-plan-draft'
import type { DayAssignmentValue } from '../../types/day-assignment'
import type { WorkoutSession } from '../../types/workout-session'

type DayAssignmentSheetProps = {
  day: WeekPlanDay
  sessions: WorkoutSession[]
  onSelect: (value: DayAssignmentValue) => void
  onClose: () => void
}

export const DayAssignmentSheet = ({
  day,
  sessions,
  onSelect,
  onClose,
}: DayAssignmentSheetProps) => {
  const { t } = useTranslation('seances')
  const choices = [
    ...sessions.map(({ id, name, imageUrl }) => ({
      value: id,
      title: name,
      thumbnail: <SessionThumbnail imageUrl={imageUrl} />,
    })),
    {
      value: 'rest',
      title: t('weekPlan.rest'),
      thumbnail: <Thumbnail fallbackIcon="moon" size="sm" />,
    },
    {
      value: 'free',
      title: t('weekPlan.free'),
      thumbnail: <Thumbnail fallbackIcon="plus" size="sm" />,
    },
  ]

  return (
    <BottomSheet title={day.name} onClose={onClose}>
      {choices.map(({ value, title, thumbnail }) => {
        const isCurrent = value === day.assignment

        return (
          <ListRow
            key={value}
            variant={isCurrent ? 'accent' : 'surface'}
            leading={thumbnail}
            title={title}
            trailing={isCurrent && <Icon name="check" />}
            onClick={() => onSelect(value)}
          />
        )
      })}
    </BottomSheet>
  )
}
