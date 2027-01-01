import type { PageTemplateProps } from './page-template.types'
import './page-template.scss'

export const PageTemplate = ({ header, footer, children }: PageTemplateProps) => (
  <div className="page-template">
    {header && <header className="page-template__header">{header}</header>}
    <main className="page-template__content" data-scroll-container>
      <div className="page-template__body">{children}</div>
    </main>
    {footer && <footer className="page-template__footer">{footer}</footer>}
  </div>
)
