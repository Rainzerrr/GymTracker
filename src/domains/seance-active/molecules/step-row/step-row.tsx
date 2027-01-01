import type { ReactNode } from 'react'
import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import { classNames } from '@shared/utils/class-names/class-names'
import './step-row.scss'

type StepRowProps = {
  icon: IconName
  title: string
  subtitle: string
  isHighlighted?: boolean
  action: ReactNode
}

export const StepRow = ({ icon, title, subtitle, isHighlighted, action }: StepRowProps) => (
  <div className="step-row">
    <span className={classNames('step-row__icon', isHighlighted && 'step-row__icon--highlighted')}>
      <Icon name={icon} />
    </span>
    <span className="step-row__text">
      <span className="step-row__title">{title}</span>
      <span className="step-row__subtitle">{subtitle}</span>
    </span>
    {action}
  </div>
)
