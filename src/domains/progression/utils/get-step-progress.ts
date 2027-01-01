const LAST_SCORE = 12

// Part déjà faite du palier en cours : 7,4 sur l'échelle, c'est 40 % du chemin vers le 8e.
export const getStepProgress = (score: number): number => (score >= LAST_SCORE ? 1 : score % 1)
