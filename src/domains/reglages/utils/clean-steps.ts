// Étapes prêtes à enregistrer : sans espaces superflus ni ligne vide.
export const cleanSteps = (steps: string[]): string[] =>
  steps.map((step) => step.trim()).filter((step) => step !== '')
