import { useTranslation } from 'react-i18next'
import { Athlete } from '@shared/atoms/athlete'
import { Button } from '@shared/atoms/button'
import { Icon } from '@shared/atoms/icon'
import { IconButton } from '@shared/atoms/icon-button'
import { Panel } from '@shared/atoms/panel'
import { formatDurationClock } from '@shared/utils/date/format-duration-clock'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useLiveDuel } from '../../hooks/use-live-duel'
import { useSessionRest } from '../../hooks/use-session-rest'
import { DuelScore } from '../../molecules/duel-score'
import { TickRing } from '../../molecules/tick-ring'
import { RestSteps } from './rest-steps'
import './rest-view.scss'

const ADJUST_SECONDS = 15

export const RestView = () => {
  const { t } = useTranslation('seanceActive')
  const { session, apply } = useLiveSessionContext()
  const { duel } = useLiveDuel(session)
  const { remainingSeconds, totalSeconds, adjustRest, skipRest, minimizeRest } = useSessionRest(
    session.rest,
    apply,
  )

  return (
    <div className="rest-view">
      <div className="rest-view__stage">
        <div className="rest-view__minimize">
          <IconButton icon="shrink" size="sm" label={t('rest.minimize')} onClick={minimizeRest} />
        </div>
        <TickRing progress={remainingSeconds / Math.max(1, totalSeconds)}>
          <Athlete src="/images/athletes/repos-serviette.webp" />
        </TickRing>
        <div className="rest-view__clock">
          <span className="rest-view__clock-icon">
            <Icon name="timer" />
          </span>
          <span className="rest-view__clock-text">
            <span className="rest-view__clock-label">{t('rest.title')}</span>
            <span className="rest-view__clock-value" role="timer">
              {formatDurationClock(remainingSeconds)}
            </span>
          </span>
        </div>
      </div>
      <Panel>
        <div className="rest-view__controls">
          <Button
            label={t('rest.less', { seconds: ADJUST_SECONDS })}
            variant="surface"
            fullWidth
            onClick={() => adjustRest(-ADJUST_SECONDS)}
          />
          <Button label={t('rest.skip')} variant="ink" fullWidth onClick={skipRest} />
          <Button
            label={t('rest.more', { seconds: ADJUST_SECONDS })}
            variant="surface"
            fullWidth
            onClick={() => adjustRest(ADJUST_SECONDS)}
          />
        </div>
        {duel && <DuelScore duel={duel} />}
        <RestSteps />
      </Panel>
    </div>
  )
}
