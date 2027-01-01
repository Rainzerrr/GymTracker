import { useTranslation } from 'react-i18next'
import { ActionButton } from '@shared/molecules/action-button'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { formatDateLabel } from '@shared/utils/date/format-date-label'
import { BackupFilePicker } from '../../molecules/backup-file-picker'
import { BackupRestore } from '../backup-restore'
import type { BackupSheetProps } from './backup-sheet.types'
import './backup-sheet.scss'

export const BackupSheet = ({ backup, memberSinceIso, onClose }: BackupSheetProps) => {
  const { t } = useTranslation('profil')
  const { importState, exportData, readFile, cancelImport, confirmImport } = backup
  const hasError = importState.status === 'error'

  // Une restauration commencée puis abandonnée ne doit pas réapparaître à la prochaine ouverture.
  const close = () => {
    cancelImport()
    onClose()
  }

  return (
    <BottomSheet title={t('backup.title')} subtitle={t('backup.hint')} onClose={close}>
      {importState.status === 'ready' ? (
        <BackupRestore
          exportedAt={importState.backup.exportedAt}
          {...importState.summary}
          onCancel={cancelImport}
          onConfirm={confirmImport}
        />
      ) : (
        <>
          <ActionButton icon="download" label={t('backup.export')} onClick={exportData} />
          <BackupFilePicker label={t('backup.import')} onSelect={readFile} />
        </>
      )}
      {hasError && (
        <p className="backup-sheet__error" role="alert">
          {t(`backup.errors.${importState.reason}`)}
        </p>
      )}
      <p className="backup-sheet__member-since">
        {t('backup.memberSince', { date: formatDateLabel(memberSinceIso) })}
      </p>
    </BottomSheet>
  )
}
