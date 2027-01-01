import { Icon } from '@shared/atoms/icon'
import { splitPostureStep } from '../../utils/split-posture-step'
import type { PostureChecklistProps } from './posture-checklist.types'
import './posture-checklist.scss'

export const PostureChecklist = ({ steps, isValidated, onToggleStep }: PostureChecklistProps) => (
  <ul>
    {steps.map(({ label, isDone }, index) => {
      const { name, detail } = splitPostureStep(label)

      return (
        <li key={`${index}-${label}`} className="posture-checklist__item">
          <label className="posture-checklist__step">
            <input
              type="checkbox"
              className="posture-checklist__input"
              checked={isDone}
              disabled={isValidated}
              onChange={() => onToggleStep(index)}
            />
            <span className="posture-checklist__mark">
              {isDone && <Icon name="check" size="sm" />}
            </span>
            <span className="posture-checklist__name">{name}</span>
            {detail && <span className="posture-checklist__detail">{detail}</span>}
          </label>
        </li>
      )
    })}
  </ul>
)
