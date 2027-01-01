import { useState } from 'react'
import { cleanSteps } from '../utils/clean-steps'

type PostureStepsEditorOptions = {
  steps: string[]
  onChange: (steps: string[]) => void
  onClose: () => void
}

// Chaque frappe est enregistrée : rien n'est perdu si l'app est quittée en pleine saisie. Le ménage
// (lignes vidées, nouvelle étape pas encore ajoutée) se fait à la fermeture.
export const usePostureStepsEditor = ({ steps, onChange, onClose }: PostureStepsEditorOptions) => {
  const [newStep, setNewStep] = useState('')

  const updateStep = (index: number, value: string) =>
    onChange(steps.map((step, position) => (position === index ? value : step)))

  const removeStep = (index: number) =>
    onChange(steps.filter((_step, position) => position !== index))

  const commitSteps = () => {
    const nextSteps = cleanSteps([...steps, newStep])
    const hasChanged = nextSteps.join('\n') !== steps.join('\n')

    if (hasChanged) {
      onChange(nextSteps)
    }

    setNewStep('')
  }

  const close = () => {
    commitSteps()
    onClose()
  }

  return { newStep, setNewStep, updateStep, removeStep, addStep: commitSteps, close }
}
