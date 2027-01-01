import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import type { SessionLogEntry } from '@domains/seance-active/types/session-log-entry'
import { Button } from '@shared/atoms/button'
import { useGoBack } from '@shared/hooks/use-go-back'
import { BackHeader } from '@shared/molecules/back-header'
import { PageTemplate } from '@shared/templates/page-template'
import { PROGRESSION_VIEW_PATHS } from '../../data/progression-views'
import { useSessionEntryEditor } from '../../hooks/use-session-entry-editor'
import { PerformedSessionHero } from '../../organisms/performed-session-hero'
import { SessionActionsSheet } from '../../organisms/session-actions-sheet'
import { PerformedExercises } from '../performed-exercises'

type PerformedSessionProps = {
  entry: SessionLogEntry
}

export const PerformedSession = ({ entry }: PerformedSessionProps) => {
  const navigate = useNavigate()
  const goBack = useGoBack(PROGRESSION_VIEW_PATHS.sessions)
  const { t } = useTranslation('common')
  const { correctionPath, remove } = useSessionEntryEditor(entry)
  const [isEditing, setIsEditing] = useState(false)

  const editButton = (
    <Button
      label={t('actions.edit')}
      icon="pencil"
      variant="surface"
      onClick={() => setIsEditing(true)}
    />
  )

  return (
    <PageTemplate header={<BackHeader action={editButton} onBack={goBack} />}>
      <PerformedSessionHero entry={entry} />
      <PerformedExercises entry={entry} />
      {isEditing && (
        <SessionActionsSheet
          name={entry.sessionName}
          onCorrect={() => navigate(correctionPath)}
          onDelete={remove}
          onClose={() => setIsEditing(false)}
        />
      )}
    </PageTemplate>
  )
}
