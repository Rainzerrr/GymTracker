export type PickerOption = { value: number; label: string }

export type OptionPickerProps = {
  label: string
  hint?: string
  // Quand un titre au-dessus dit déjà de quoi il s'agit
  isLabelHidden?: boolean
  // Du plus petit au plus grand, valeur actuelle comprise
  options: PickerOption[]
  value: number
  onChange: (value: number) => void
}
