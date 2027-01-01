import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import './undo-notice.scss'

type UndoNoticeProps = {
  message: string
  onUndo: () => void
}

export const UndoNotice = ({ message, onUndo }: UndoNoticeProps) => {
  const { t } = useTranslation('seances')

  return (
    <div className="undo-notice" aria-live="polite">
      <p className="undo-notice__message">{message}</p>
      <button type="button" className="undo-notice__button" onClick={onUndo}>
        <Icon name="undo" size="sm" />
        {t('builder.undo')}
      </button>
    </div>
  )
}
