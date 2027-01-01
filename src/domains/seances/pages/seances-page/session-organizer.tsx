import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useSessions } from '../../hooks/use-sessions'
import { SessionActionsSheet } from '../../organisms/session-actions-sheet'
import { SessionMenuSheet } from '../../organisms/session-menu-sheet'
import { SessionOrderSheet } from '../../organisms/session-order-sheet'

type SessionOrganizerProps = {
  onClose: () => void
}

// Enchaîne les feuilles du « + » : le menu, l'ordre des séances, puis les actions sur l'une d'elles.
export const SessionOrganizer = ({ onClose }: SessionOrganizerProps) => {
  const { t } = useTranslation('seances')
  const navigate = useNavigate()
  const { sessions, duplicateSession, moveSession, removeSession } = useSessions()
  const [isReordering, setIsReordering] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selectedIndex = sessions.findIndex(({ id }) => id === selectedId)
  const closeActions = () => setSelectedId(null)

  if (selectedIndex !== -1) {
    const { id, name } = sessions[selectedIndex]

    return (
      <SessionActionsSheet
        name={name}
        position={selectedIndex + 1}
        count={sessions.length}
        onMove={(direction) => moveSession(selectedIndex, selectedIndex + direction)}
        onDuplicate={() => {
          duplicateSession(id, t('order.copyName', { name }))
          closeActions()
        }}
        onRemove={() => {
          removeSession(id)
          closeActions()
        }}
        onClose={closeActions}
      />
    )
  }

  if (isReordering && sessions.length > 0) {
    return (
      <SessionOrderSheet
        sessions={sessions}
        onMove={moveSession}
        onSelect={setSelectedId}
        onClose={onClose}
      />
    )
  }

  return (
    <SessionMenuSheet
      canReorder={sessions.length > 0}
      onCreate={() => void navigate('/seances/nouvelle')}
      onPlan={() => void navigate('/seances/planning')}
      onReorder={() => setIsReordering(true)}
      onClose={onClose}
    />
  )
}
