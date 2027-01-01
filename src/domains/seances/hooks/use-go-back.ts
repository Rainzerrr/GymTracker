import { useNavigate } from 'react-router-dom'

const hasPreviousPage = () => {
  const state = window.history.state as { idx?: number } | null

  return (state?.idx ?? 0) > 0
}

// Revient à l'écran d'où l'on vient, ou à `fallback` quand la page a été ouverte directement.
export const useGoBack = (fallback: string) => {
  const navigate = useNavigate()

  return () => {
    if (hasPreviousPage()) {
      void navigate(-1)
    } else {
      void navigate(fallback, { replace: true })
    }
  }
}
