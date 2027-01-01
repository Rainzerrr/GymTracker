// Ce que propose le bouton principal selon le jour choisi.
export type SessionAction = 'start' | 'resume' | 'view' | 'log' | 'preview'

// Une semaine sans aucune séance prévue propose de la remplir.
export type HomeAction = SessionAction | 'plan'
