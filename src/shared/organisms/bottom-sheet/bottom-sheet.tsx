import { createPortal } from 'react-dom'
import { useTranslation } from 'react-i18next'
import { useDragToClose } from '@shared/hooks/use-drag-to-close'
import { useModalBehavior } from '@shared/hooks/use-modal-behavior'
import { CloseOnBack } from './close-on-back'
import type { BottomSheetProps } from './bottom-sheet.types'
import './bottom-sheet.scss'

export const BottomSheet = ({
  title,
  subtitle,
  action,
  closesOnBack = true,
  onClose,
  children,
}: BottomSheetProps) => {
  const { t } = useTranslation('common')
  const { panelRef, dragHandlers } = useDragToClose(onClose)
  useModalBehavior(onClose)

  return createPortal(
    <div className="bottom-sheet">
      {closesOnBack && <CloseOnBack onClose={onClose} />}
      <button
        type="button"
        className="bottom-sheet__backdrop"
        onClick={onClose}
        aria-label={t('actions.close')}
        tabIndex={-1}
      />
      <dialog
        ref={panelRef}
        className="bottom-sheet__panel"
        open
        aria-modal="true"
        aria-label={title}
      >
        <header className="bottom-sheet__header" {...dragHandlers}>
          <button
            type="button"
            className="bottom-sheet__handle"
            onClick={onClose}
            aria-label={t('actions.close')}
          />
          <div className="bottom-sheet__heading">
            <h2 className="bottom-sheet__title">{title}</h2>
            {action}
          </div>
          {subtitle && <p className="bottom-sheet__subtitle">{subtitle}</p>}
        </header>
        <div className="bottom-sheet__body">{children}</div>
      </dialog>
    </div>,
    document.body,
  )
}
