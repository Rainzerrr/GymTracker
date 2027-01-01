import { useTranslation } from 'react-i18next'
import { Athlete } from '@shared/atoms/athlete'
import { FloatingStat } from '@shared/molecules/floating-stat'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { resolveImageUrl } from '@shared/utils/image/image-url'
import { formatNumber } from '@shared/utils/number/format-number'
import type { SessionHeroProps } from './session-hero.types'
import './session-hero.scss'

// La barre a disparu au détourage de cette photo : on la redessine derrière les mains.
const PULLDOWN_IMAGE_URL = '/images/athletes/tirage-prise-serree-poulie.webp'
const SHORT_TITLE_LENGTH = 12

export const SessionHero = ({
  title,
  subtitle,
  imageUrl,
  durationMinutes,
  setCount,
}: SessionHeroProps) => {
  const { t } = useTranslation('home')
  const athleteUrl = resolveImageUrl(imageUrl)
  const hasBar = athleteUrl === PULLDOWN_IMAGE_URL
  const titleSize = title.length > SHORT_TITLE_LENGTH ? 'md' : 'lg'

  return (
    <section className="session-hero">
      <ScreenTitle title={title} subtitle={subtitle} size={titleSize} />
      <div className="session-hero__stage">
        <div className="session-hero__athlete">
          {hasBar && <span className="session-hero__bar" />}
          <Athlete src={athleteUrl} />
        </div>
        <div className="session-hero__stats">
          <FloatingStat
            icon="timer"
            value={formatNumber(durationMinutes)}
            label={t('stats.minutes')}
          />
          <FloatingStat
            icon="dumbbell"
            value={formatNumber(setCount)}
            label={t('stats.sets', { count: setCount })}
          />
        </div>
      </div>
    </section>
  )
}
