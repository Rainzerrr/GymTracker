import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useSessionHistory } from '../../hooks/use-session-history'
import { EmptyNote } from '../../molecules/empty-note'
import { SessionHistory } from '../../organisms/session-history'
import { WeeklyActivity } from '../../organisms/weekly-activity'

export const SessionsView = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('progression')
  const { items, weeks } = useSessionHistory()

  if (items.length === 0) {
    return <EmptyNote icon="calendar" text={t('sessions.empty')} />
  }

  return (
    <>
      <WeeklyActivity weeks={weeks} />
      <SessionHistory items={items} onSelect={(id) => navigate(`/progression/seances/${id}`)} />
    </>
  )
}
