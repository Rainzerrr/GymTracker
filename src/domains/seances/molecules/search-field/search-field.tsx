import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { IconButton } from '@shared/atoms/icon-button'
import './search-field.scss'

type SearchFieldProps = {
  value: string
  placeholder: string
  onChange: (value: string) => void
}

export const SearchField = ({ value, placeholder, onChange }: SearchFieldProps) => {
  const { t } = useTranslation('seances')

  return (
    <div className="search-field">
      <Icon name="search" />
      <input
        className="search-field__input"
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value !== '' && (
        <IconButton
          icon="close"
          label={t('picker.clearSearch')}
          variant="quiet"
          size="sm"
          onClick={() => onChange('')}
        />
      )}
    </div>
  )
}
