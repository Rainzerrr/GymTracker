import { useTranslation } from 'react-i18next'
import { DuelScore } from '../../molecules/duel-score'
import type { Duel } from '../../types/duel'
import './duel-card.scss'

type DuelCardProps = { duel: Duel }

export const DuelCard = ({ duel }: DuelCardProps) => {
  const { t } = useTranslation('seanceActive')

  return (
    <section className="duel-card">
      <h2 className="duel-card__title">{t(`duel.title.${duel.result}`)}</h2>
      <DuelScore duel={duel} />
    </section>
  )
}
