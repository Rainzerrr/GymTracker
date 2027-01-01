import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { Thumbnail } from '@shared/atoms/thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import type { WeekPlanDay } from '../../hooks/use-week-plan-draft'
import { SessionThumbnail } from '../session-thumbnail'

type WeekDayRowProps = {
  day: WeekPlanDay
  onClick: () => void
}

const getVariant = ({ isToday, session }: WeekPlanDay) => {
  if (isToday) {
    return 'accent'
  }

  return session ? 'surface' : 'ghost'
}

export const WeekDayRow = ({ day, onClick }: WeekDayRowProps) => {
  const { t } = useTranslation('seances')
  const { session, assignment, name } = day
  const isRest = assignment === 'rest'
  const emptyLabel = isRest ? t('weekPlan.rest') : t('weekPlan.free')
  const leading = session ? (
    <SessionThumbnail imageUrl={session.imageUrl} />
  ) : (
    <Thumbnail fallbackIcon={isRest ? 'moon' : 'plus'} size="sm" />
  )

  return (
    <ListRow
      variant={getVariant(day)}
      leading={leading}
      overline={name}
      title={session?.name ?? emptyLabel}
      trailing={<Icon name="down" />}
      onClick={onClick}
    />
  )
}
