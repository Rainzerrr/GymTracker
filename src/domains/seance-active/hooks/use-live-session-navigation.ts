import { useNavigate, useSearchParams } from 'react-router-dom'
import type { LiveSession } from '../types/live-session'
import type { useLiveSession } from './use-live-session'
import { useSessionCompletion } from './use-session-completion'

const VIEW_PARAM = 'vue'
const OUTLINE_VIEW = 'plan'

// Le plan de séance est dans l'URL : le retour arrière le referme au lieu de quitter la séance.
export const useLiveSessionNavigation = (
  live: ReturnType<typeof useLiveSession>,
  session: LiveSession,
) => {
  const navigate = useNavigate()
  const [searchParams, setSearchParams] = useSearchParams()
  const { completeSession } = useSessionCompletion()

  return {
    isOutlineOpen: searchParams.get(VIEW_PARAM) === OUTLINE_VIEW,
    openOutline: () => setSearchParams({ [VIEW_PARAM]: OUTLINE_VIEW }),
    closeOutline: () => setSearchParams({}, { replace: true }),
    collapse: () => navigate('/'),
    complete: (endedAt: number) => {
      completeSession(session, endedAt)
      navigate('/seance-recap', { replace: true })
    },
    discard: () => {
      live.clear()
      navigate('/', { replace: true })
    },
  }
}
