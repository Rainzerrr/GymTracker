export const LANGUAGES = ['fr', 'en'] as const

export type Language = (typeof LANGUAGES)[number]

// Langue du téléphone au premier lancement : français si c'est la sienne, anglais sinon.
export const detectLanguage = (deviceLanguage: string | undefined): Language =>
  !deviceLanguage || deviceLanguage.toLowerCase().startsWith('fr') ? 'fr' : 'en'
