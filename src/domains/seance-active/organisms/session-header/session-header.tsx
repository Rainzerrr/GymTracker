import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { IconButton } from '@shared/atoms/icon-button'
import { useStopwatch } from '@shared/hooks/use-stopwatch'
import { formatDurationClock } from '@shared/utils/date/format-duration-clock'
import './session-header.scss'

type SessionHeaderProps = {
  startedAt: number
  onCollapse: () => void
  onFinish: () => void
}

// Le chrono tourne ici : seul ce bloc se re-rend chaque seconde.
export const SessionHeader = ({ startedAt, onCollapse, onFinish }: SessionHeaderProps) => {
  const { t } = useTranslation('seanceActive')
  const elapsedSeconds = useStopwatch(startedAt, true)

  return (
    <div className="session-header">
      <IconButton icon="down" label={t('header.collapse')} onClick={onCollapse} />
      <time className="session-header__clock">{formatDurationClock(elapsedSeconds)}</time>
      <Button label={t('header.finish')} variant="surface" onClick={onFinish} />
    </div>
  )
}
