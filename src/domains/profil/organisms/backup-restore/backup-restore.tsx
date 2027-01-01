import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { formatDateLabel } from '@shared/utils/date/format-date-label'
import './backup-restore.scss'

type BackupRestoreProps = {
  // Vide si le fichier ne dit pas quand il a été créé
  exportedAt: string
  sessionCount: number
  loggedSessionCount: number
  onCancel: () => void
  onConfirm: () => void
}

// Dernier arrêt avant d'écraser les données de l'appareil : ce que contient le fichier choisi.
export const BackupRestore = ({
  exportedAt,
  sessionCount,
  loggedSessionCount,
  onCancel,
  onConfirm,
}: BackupRestoreProps) => {
  const { t } = useTranslation('profil')
  const title = exportedAt
    ? t('backup.restoreTitle', { date: formatDateLabel(exportedAt) })
    : t('backup.restoreUndatedTitle')

  return (
    <section className="backup-restore">
      <h3 className="backup-restore__title">{title}</h3>
      <p>{t('backup.createdSessions', { count: sessionCount })}</p>
      <p>{t('backup.loggedSessions', { count: loggedSessionCount })}</p>
      <p className="backup-restore__warning">{t('backup.restoreWarning')}</p>
      <div className="backup-restore__actions">
        <Button label={t('backup.confirm')} variant="ink" fullWidth onClick={onConfirm} />
        <Button label={t('backup.cancel')} variant="surface" fullWidth onClick={onCancel} />
      </div>
    </section>
  )
}
