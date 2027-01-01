import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SPLASH_EXIT_DELAY_MS, SPLASH_FINISH_DELAY_MS } from '@shared/constants/splash'
import './app-splash.scss'

type AppSplashProps = {
  onFinish: () => void
}

export const AppSplash = ({ onFinish }: AppSplashProps) => {
  const { t } = useTranslation('common')
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    const exitTimer = setTimeout(() => setIsExiting(true), SPLASH_EXIT_DELAY_MS)
    const finishTimer = setTimeout(onFinish, SPLASH_FINISH_DELAY_MS)

    return () => {
      clearTimeout(exitTimer)
      clearTimeout(finishTimer)
    }
  }, [onFinish])

  return (
    <div role="presentation" className={`app-splash ${isExiting ? 'app-splash--exiting' : ''}`}>
      <svg className="app-splash__mark" viewBox="0 0 512 512" aria-hidden="true">
        <rect
          className="app-splash__plate app-splash__plate--left"
          x="90"
          y="156"
          width="56"
          height="200"
          rx="20"
        />
        <rect
          className="app-splash__collar app-splash__collar--left"
          x="150"
          y="196"
          width="24"
          height="120"
          rx="10"
        />
        <rect className="app-splash__bar-shape" x="174" y="236" width="164" height="40" rx="10" />
        <rect
          className="app-splash__collar app-splash__collar--right"
          x="338"
          y="196"
          width="24"
          height="120"
          rx="10"
        />
        <rect
          className="app-splash__plate app-splash__plate--right"
          x="366"
          y="156"
          width="56"
          height="200"
          rx="20"
        />
      </svg>
      <p className="app-splash__wordmark">{t('app.name')}</p>
      <p className="app-splash__tagline">{t('app.tagline')}</p>
      <div className="app-splash__progress">
        <span className="app-splash__progress-fill" />
      </div>
    </div>
  )
}
