import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { IconButton } from '@shared/atoms/icon-button'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { useSessionCards } from '../../hooks/use-session-cards'
import { useSessions } from '../../hooks/use-sessions'
import { useStarterProgram } from '../../hooks/use-starter-program'
import { SessionCard } from '../../molecules/session-card'
import { SessionListEmpty } from '../../molecules/session-list-empty'
import { SessionOrganizer } from './session-organizer'
import './seances-page.scss'

export const SeancesPage = () => {
  const navigate = useNavigate()
  const { t } = useTranslation('seances')
  const { sessions } = useSessions()
  const { installStarterProgram } = useStarterProgram()
  const [isOrganizerOpen, setIsOrganizerOpen] = useState(false)
  const cards = useSessionCards(sessions)
  const openSession = (id: string) => void navigate(`/seances/${id}`)

  return (
    <div className="seances-page">
      <header className="seances-page__header">
        <ScreenTitle title={t('list.title')} />
        <IconButton icon="plus" label={t('list.add')} onClick={() => setIsOrganizerOpen(true)} />
      </header>
      {cards.length === 0 && (
        <SessionListEmpty
          onInstallStarter={installStarterProgram}
          onCreate={() => openSession('nouvelle')}
        />
      )}
      <ul className="seances-page__list">
        {cards.map(({ id, ...card }) => (
          <li key={id}>
            <SessionCard
              {...card}
              onOpen={() => openSession(id)}
              onStart={() => void navigate(`/seance-active/${id}`)}
            />
          </li>
        ))}
      </ul>
      {isOrganizerOpen && <SessionOrganizer onClose={() => setIsOrganizerOpen(false)} />}
    </div>
  )
}
