export type PostureChecklistProps = {
  steps: { label: string; isDone: boolean }[]
  onToggleStep: (index: number) => void
}
