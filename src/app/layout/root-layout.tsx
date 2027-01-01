import { Outlet } from 'react-router-dom'
import { useOnboardingAutoLaunch } from '@domains/onboarding/hooks/use-onboarding-auto-launch'
import { RestAlert } from '@domains/seance-active/blocks/rest-alert'
import { useStaleSessionRecovery } from '@domains/seance-active/hooks/use-stale-session-recovery'
import { ScrollRestoration } from './scroll-restoration'
import './root-layout.scss'

export const RootLayout = () => {
  useOnboardingAutoLaunch()
  useStaleSessionRecovery()

  return (
    <div className="root-layout" data-scroll-container>
      <ScrollRestoration />
      <RestAlert />
      <Outlet />
    </div>
  )
}
