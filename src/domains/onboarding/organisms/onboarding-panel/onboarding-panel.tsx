import type { ReactNode } from 'react'
import { Panel } from '@shared/atoms/panel'
import './onboarding-panel.scss'

type OnboardingPanelProps = {
  title: string
  text: string
  // Actions de l'étape, toujours au même endroit sous le pouce
  children: ReactNode
}

export const OnboardingPanel = ({ title, text, children }: OnboardingPanelProps) => (
  <Panel>
    <div className="onboarding-panel">
      <div aria-live="polite">
        <div key={title} className="onboarding-panel__copy">
          <h1 className="onboarding-panel__title">{title}</h1>
          <p className="onboarding-panel__text">{text}</p>
        </div>
      </div>
      {children}
    </div>
  </Panel>
)
