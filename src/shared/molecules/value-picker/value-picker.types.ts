export type ValuePickerProps = {
  label: string
  hint?: string
  value: number
  step?: number
  min?: number
  max?: number
  onChange: (value: number) => void
}
