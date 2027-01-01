import { useTranslation } from 'react-i18next'
import { DuelMarks } from '../../atoms/duel-marks'
import type { Duel } from '../../types/duel'
import './duel-score.scss'

type DuelScoreProps = { duel: Duel }

// Le score du duel, avec une marque par série.
export const DuelScore = ({ duel }: DuelScoreProps) => {
  const { t } = useTranslation('seanceActive')
  const { rounds, won, lost } = duel

  return (
    <p className="duel-score">
      <span className="duel-score__description">{t('duel.label', { won, lost })}</span>
      <span className="duel-score__side" aria-hidden="true">
        <span className="duel-score__name">{t('duel.you')}</span>
        <span className="duel-score__points">{won}</span>
      </span>
      <DuelMarks rounds={rounds} />
      <span className="duel-score__side duel-score__side--past" aria-hidden="true">
        <span className="duel-score__points">{lost}</span>
        <span className="duel-score__name">{t('duel.past')}</span>
      </span>
    </p>
  )
}
