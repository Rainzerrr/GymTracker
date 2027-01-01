import { useLocation, useNavigate } from 'react-router-dom'

// Revient à l'écran d'où l'on vient. `fallback` sert quand la page a été ouverte directement
// (lien, rechargement) : il n'y a alors aucun écran précédent dans l'app.
export const useGoBack = (fallback: string) => {
  const navigate = useNavigate()
  const { key } = useLocation()
  const isFirstScreen = key === 'default'

  return () => (isFirstScreen ? navigate(fallback, { replace: true }) : navigate(-1))
}
