import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { TrendLine } from '@shared/atoms/trend-line'
import { formatNumber } from '@shared/utils/number/format-number'
import type { BodyWeightEntry } from '../../utils/body-weight-history'
import './profil-body-weight.scss'

// Un mois de pesées quotidiennes, ou plus si elles sont espacées : au-delà, la courbe se tasse.
const TREND_ENTRIES = 30
// 200 g de variation ne doivent pas ressembler à une chute.
const MIN_SPAN_KG = 2

type ProfilBodyWeightProps = {
  // `null` tant qu'on ne s'est jamais pesé
  bodyWeightKg: number | null
  history: BodyWeightEntry[]
  onWeigh: () => void
}

export const ProfilBodyWeight = ({ bodyWeightKg, history, onWeigh }: ProfilBodyWeightProps) => {
  const { t } = useTranslation('profil')
  const trend = history.slice(-TREND_ENTRIES).map((entry) => entry.kg)

  return (
    <section className="profil-body-weight">
      <div className="profil-body-weight__header">
        <div>
          <h2 className="profil-body-weight__label">{t('bodyWeight.label')}</h2>
          <p className="profil-body-weight__value">
            {bodyWeightKg === null ? '–' : formatNumber(bodyWeightKg)}
            <span className="profil-body-weight__unit"> kg</span>
          </p>
        </div>
        <Button label={t('bodyWeight.weigh')} variant="wash" size="sm" onClick={onWeigh} />
      </div>
      {trend.length > 1 && (
        <TrendLine values={trend} minSpan={MIN_SPAN_KG} label={t('bodyWeight.trendLabel')} />
      )}
      {trend.length === 0 && <p className="profil-body-weight__hint">{t('bodyWeight.noEntry')}</p>}
    </section>
  )
}
