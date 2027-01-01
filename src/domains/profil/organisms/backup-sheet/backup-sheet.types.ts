import type { useDataBackup } from '@shared/hooks/use-data-backup'

export type BackupSheetProps = {
  backup: ReturnType<typeof useDataBackup>
  memberSinceIso: string
  onClose: () => void
}
