import { useRestAlert } from '../../hooks/use-rest-alert'

// Sans rendu : son horloge ne redessine ainsi aucun écran.
export const RestAlert = () => {
  useRestAlert()

  return null
}
