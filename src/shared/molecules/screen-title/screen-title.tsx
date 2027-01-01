import './screen-title.scss'

type ScreenTitleProps = {
  title: string
  subtitle?: string
  size?: 'md' | 'lg'
}

export const ScreenTitle = ({ title, subtitle, size = 'md' }: ScreenTitleProps) => (
  <div className="screen-title">
    <h1 className={`screen-title__title screen-title__title--${size}`}>{title}</h1>
    {subtitle && <p className="screen-title__subtitle">{subtitle}</p>}
  </div>
)
