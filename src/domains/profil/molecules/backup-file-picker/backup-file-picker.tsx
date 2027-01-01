import { useRef } from 'react'
import type { ChangeEvent } from 'react'
import { Button } from '@shared/atoms/button'
import './backup-file-picker.scss'

type BackupFilePickerProps = {
  label: string
  onSelect: (file: File) => void
}

export const BackupFilePicker = ({ label, onSelect }: BackupFilePickerProps) => {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]

    // Vide l'input pour pouvoir re-sélectionner le même fichier après une annulation.
    event.target.value = ''

    if (file) {
      onSelect(file)
    }
  }

  return (
    <>
      <Button
        label={label}
        icon="upload"
        variant="surface"
        fullWidth
        onClick={() => inputRef.current?.click()}
      />
      <input
        ref={inputRef}
        className="backup-file-picker"
        type="file"
        accept="application/json,.json"
        onChange={handleChange}
        tabIndex={-1}
        aria-hidden="true"
      />
    </>
  )
}
