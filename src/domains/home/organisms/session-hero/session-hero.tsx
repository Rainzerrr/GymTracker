import { useTranslation } from 'react-i18next'
import { AthleteStage } from '@shared/molecules/athlete-stage'
import { FloatingStat } from '@shared/molecules/floating-stat'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { formatNumber } from '@shared/utils/number/format-number'
import type { SessionHeroProps } from './session-hero.types'
import './session-hero.scss'

const SHORT_TITLE_LENGTH = 12

export const SessionHero = ({
  title,
  subtitle,
  imageUrl,
  durationMinutes,
  setCount,
}: SessionHeroProps) => {
  const { t } = useTranslation('home')
  const titleSize = title.length > SHORT_TITLE_LENGTH ? 'md' : 'lg'

  return (
    <section className="session-hero">
      <ScreenTitle title={title} subtitle={subtitle} size={titleSize} />
      <AthleteStage src={imageUrl}>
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
      </AthleteStage>
    </section>
  )
}
