import { useTranslation } from 'react-i18next'
import type { IconName } from '@shared/atoms/icon'
import { ActionButton } from '@shared/molecules/action-button'
import type { HomeAction } from '../../types/session-action'
import './day-action.scss'

const ACTION_ICONS: Record<HomeAction, IconName> = {
  start: 'play',
  resume: 'play',
  view: 'right',
  log: 'pencil',
  preview: 'list',
  plan: 'calendar',
}

type DayActionProps = {
  action: HomeAction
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
