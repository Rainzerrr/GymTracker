import type { KeyboardEvent, ReactNode } from 'react'
import { classNames } from '@shared/utils/class-names/class-names'
import './posture-step-field.scss'

type PostureStepFieldProps = {
  label: string
  value: string
  placeholder: string
  // Ligne en pointillés pour l'étape à ajouter
  isNew?: boolean
  action: ReactNode
  onChange: (value: string) => void
  onSubmit: () => void
}

export const PostureStepField = ({
  label,
  value,
  placeholder,
  isNew = false,
  action,
  onChange,
  onSubmit,
}: PostureStepFieldProps) => {
  const submitOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      onSubmit()
    }
  }

  return (
    <div className={classNames('posture-step-field', isNew && 'posture-step-field--new')}>
      <div className="posture-step-field__grow" data-value={value || placeholder}>
        <textarea
          className="posture-step-field__input"
          rows={1}
          aria-label={label}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={submitOnEnter}
        />
      </div>
      {action}
    </div>
  )
}
