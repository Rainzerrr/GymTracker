import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { ActionButton } from '@shared/molecules/action-button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import './note-sheet.scss'

type NoteSheetProps = {
  exerciseName: string
  initialNote: string
  onSave: (note: string) => void
  onClose: () => void
}

export const NoteSheet = ({ exerciseName, initialNote, onSave, onClose }: NoteSheetProps) => {
  const { t } = useTranslation('seanceActive')
  const [note, setNote] = useState(initialNote)

  return (
    <BottomSheet title={t('note.title')} subtitle={exerciseName} onClose={onClose}>
      <textarea
        className="note-sheet__field"
        rows={4}
        aria-label={t('note.title')}
        placeholder={t('note.placeholder')}
        value={note}
        onChange={(event) => setNote(event.target.value)}
      />
      <ActionButton label={t('note.save')} icon="check" onClick={() => onSave(note.trim())} />
    </BottomSheet>
  )
}
