export type PostureChecklistProps = {
  steps: { label: string; isDone: boolean }[]
  // Une routine validée ne se modifie plus jusqu'au lendemain.
  isValidated: boolean
  onToggleStep: (index: number) => void
}
