import type { SessionPreview } from '../../hooks/use-session-preview'

export type SessionPreviewSheetProps = {
  preview: SessionPreview
  // Absent quand la séance ne peut pas être lancée depuis ce jour.
  startLabel?: string
  onStart: () => void
  onClose: () => void
}
