import { useTranslation } from 'react-i18next'
import { DuelMarks } from '@domains/seance-active/atoms/duel-marks'
import type { PastDuel } from '@domains/seance-active/utils/duel/build-duel-history'
import { countWinStreak } from '@domains/seance-active/utils/duel/build-duel-history'
import './duel-record.scss'

type DuelRecordProps = { duels: PastDuel[] }

const SHOWN_DUELS = 12

// Le palmarès contre soi-même : les séances récentes, et les victoires d'affilée.
export const DuelRecord = ({ duels }: DuelRecordProps) => {
  const { t } = useTranslation('progression')
  const recent = duels.slice(-SHOWN_DUELS)
  const winCount = recent.filter(({ result }) => result === 'won').length
  const streak = countWinStreak(duels)

  if (recent.length === 0) {
    return null
  }

  return (
    <section className="duel-record">
      <div>
        <h2 className="duel-record__title">{t('duels.title')}</h2>
        <p className="duel-record__summary">
          {streak > 1
            ? t('duels.streak', { count: streak })
            : t('duels.wins', { count: winCount, total: recent.length })}
        </p>
      </div>
      <span className="duel-record__marks">
        <DuelMarks rounds={recent.map(({ result }) => result)} />
      </span>
    </section>
  )
}
