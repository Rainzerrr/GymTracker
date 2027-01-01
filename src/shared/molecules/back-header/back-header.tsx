import { useTranslation } from 'react-i18next'
import { IconButton } from '@shared/atoms/icon-button'
import type { BackHeaderProps } from './back-header.types'
import './back-header.scss'

export const BackHeader = ({ title, action, onBack }: BackHeaderProps) => {
  const { t } = useTranslation('common')

  return (
    <div className="back-header">
      <IconButton icon="back" label={t('actions.back')} onClick={onBack} />
      {title && <h1 className="back-header__title">{title}</h1>}
      <div className="back-header__action">{action}</div>
    </div>
  )
}
