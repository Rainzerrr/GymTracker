import { Icon } from '@shared/atoms/icon'
import './search-field.scss'

type SearchFieldProps = {
  value: string
  placeholder: string
  onChange: (value: string) => void
}

export const SearchField = ({ value, placeholder, onChange }: SearchFieldProps) => (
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
  </div>
)
