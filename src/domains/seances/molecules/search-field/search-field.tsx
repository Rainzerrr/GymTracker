import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import './search-field.scss'

type SearchFieldProps = {
  value: string
  placeholder: string
  onChange: (value: string) => void
}

export const SearchField = ({ value, placeholder, onChange }: SearchFieldProps) => {
  const { t } = useTranslation('common')
  const input = useRef<HTMLInputElement>(null)

  const clear = () => {
    onChange('')
    input.current?.focus()
  }

  return (
    <div className="search-field">
      <Icon name="search" />
      <input
        ref={input}
        className="search-field__input"
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button
          type="button"
          className="search-field__clear"
          aria-label={t('actions.clearSearch')}
          onClick={clear}
        >
          <Icon name="close" size="sm" />
        </button>
      )}
    </div>
  )
}
