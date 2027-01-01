import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Athlete } from '@shared/atoms/athlete'
import { SPLASH_EXIT_DELAY_MS, SPLASH_FINISH_DELAY_MS } from '@shared/constants/splash'
import { classNames } from '@shared/utils/class-names/class-names'
import { LoadingBarbell } from './loading-barbell'
import './app-splash.scss'

// Préchargée dans index.html pour être là dès la première image.
const SPLASH_IMAGE_URL = '/images/athletes/ecarte-poulie-vis-a-vis.webp'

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
    <div
      role="presentation"
      className={classNames('app-splash', isExiting && 'app-splash--exiting')}
    >
      <p className="app-splash__title">
        <span className="app-splash__word">{t('splash.firstWord')}</span>
        <span className="app-splash__word app-splash__word--second">{t('splash.secondWord')}</span>
      </p>
      <div className="app-splash__athlete">
        <Athlete src={SPLASH_IMAGE_URL} />
      </div>
      <div className="app-splash__footer">
        <LoadingBarbell />
      </div>
    </div>
  )
}
