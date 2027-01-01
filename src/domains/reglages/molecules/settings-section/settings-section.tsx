import type { ReactNode } from 'react'
import { SectionLabel } from '@shared/atoms/section-label'
import './settings-section.scss'

type SettingsSectionProps = {
  title: string
  // `plain` quand le contenu porte déjà son propre fond
  variant?: 'card' | 'plain'
  children: ReactNode
}

export const SettingsSection = ({ title, variant = 'card', children }: SettingsSectionProps) => (
  <section className="settings-section">
    <SectionLabel label={title} />
    <div className={`settings-section__content settings-section__content--${variant}`}>
      {children}
    </div>
  </section>
)
