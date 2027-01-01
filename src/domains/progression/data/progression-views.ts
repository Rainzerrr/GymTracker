import type { ProgressionView } from '../types/progression-view'

// Chaque vue de l'onglet a sa propre adresse : retour arrière et liens directs fonctionnent.
export const PROGRESSION_VIEW_PATHS: Record<ProgressionView, string> = {
  sessions: '/progression',
  curves: '/progression/courbes',
  ranks: '/progression/rangs',
  volume: '/progression/volume',
}

export const PROGRESSION_VIEWS = Object.keys(PROGRESSION_VIEW_PATHS) as ProgressionView[]

export const getCurvePath = (exerciseId: string): string =>
  `${PROGRESSION_VIEW_PATHS.curves}/${exerciseId}`
