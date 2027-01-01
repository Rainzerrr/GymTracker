import { useTranslation } from 'react-i18next'
import type { IconName } from '@shared/atoms/icon'
import { ActionButton } from '@shared/molecules/action-button'
import type { SessionAction } from '../../types/session-action'
import './day-action.scss'

const ACTION_ICONS: Record<SessionAction, IconName> = {
  start: 'play',
  resume: 'play',
  view: 'right',
  log: 'pencil',
  preview: 'list',
}

type DayActionProps = {
  action: SessionAction
  onClick: () => void
}

export const DayAction = ({ action, onClick }: DayActionProps) => {
  const { t } = useTranslation('home')

  return (
    <div className="day-action">
      <ActionButton icon={ACTION_ICONS[action]} label={t(`action.${action}`)} onClick={onClick} />
    </div>
  )
}
