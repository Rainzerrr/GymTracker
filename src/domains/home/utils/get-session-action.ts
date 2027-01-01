import type { HomeDay } from '../types/home-day'
import type { SessionAction } from '../types/session-action'

export const getSessionAction = (day: HomeDay, hasResumableSession: boolean): SessionAction => {
  if (day.status === 'done') {
    return 'view'
  }

  if (day.status === 'missed') {
    return 'log'
  }

  if (!day.isToday) {
    return 'preview'
  }

  return hasResumableSession ? 'resume' : 'start'
}
