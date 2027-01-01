import { useState } from 'react'
import type { KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { classNames } from '@shared/utils/class-names/class-names'
import './editable-name.scss'

type EditableNameProps = {
  name: string
  onSave: (name: string) => void
}

const MAX_LENGTH = 30

// Toucher le prénom le rend modifiable sur place ; Échap annule.
export const EditableName = ({ name, onSave }: EditableNameProps) => {
  const { t } = useTranslation('profil')
  const [draft, setDraft] = useState<string | null>(null)

  const save = () => {
    if (draft !== null) {
      onSave(draft.trim())
    }

    setDraft(null)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.currentTarget.blur()
    }

    if (event.key === 'Escape') {
      setDraft(null)
    }
  }

  if (draft !== null) {
    return (
      <input
        ref={(input) => input?.focus()}
        className="editable-name editable-name--input"
        value={draft}
        maxLength={MAX_LENGTH}
        enterKeyHint="done"
        aria-label={t('header.nameLabel')}
        placeholder={t('header.nameLabel')}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={save}
        onKeyDown={handleKeyDown}
      />
    )
  }

  return (
    <h1>
      <button
        type="button"
        className={classNames('editable-name', !name && 'editable-name--empty')}
        aria-label={name ? t('header.editName', { name }) : undefined}
        onClick={() => setDraft(name)}
      >
        {name || t('header.addName')}
      </button>
    </h1>
  )
}
