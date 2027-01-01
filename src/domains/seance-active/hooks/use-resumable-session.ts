import { useLiveSessionStorage } from './use-live-session-storage'

// Séance commencée et pas encore terminée, à reprendre depuis l'accueil. Une séance trop ancienne a
// déjà été enregistrée au lancement (voir `useStaleSessionRecovery`).
export const useResumableSession = () => useLiveSessionStorage().liveSession
