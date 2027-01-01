import type { KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import './session-name-field.scss'

type SessionNameFieldProps = {
  name: string
  onChange: (name: string) => void
}

const LINE_BREAKS = /[\r\n]+/g

// Titre de la page et champ à la fois : il passe à la ligne quand le nom est long.
export const SessionNameField = ({ name, onChange }: SessionNameFieldProps) => {
  const { t } = useTranslation('seances')
  const placeholder = t('builder.namePlaceholder')

  const blurOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      event.currentTarget.blur()
    }
  }

  return (
    <h1 className="session-name-field">
      <span className="session-name-field__sizer" aria-hidden="true">
        {name || placeholder}
      </span>
      <textarea
        className="session-name-field__input"
        rows={1}
        maxLength={60}
        enterKeyHint="done"
        autoComplete="off"
        aria-label={t('builder.nameLabel')}
        placeholder={placeholder}
        value={name}
        onChange={(event) => onChange(event.target.value.replace(LINE_BREAKS, ' '))}
        onKeyDown={blurOnEnter}
      />
    </h1>
  )
}
