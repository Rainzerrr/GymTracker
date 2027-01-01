import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { formatShortDateLabel } from '@shared/utils/date/format-date-label'
import { classNames } from '@shared/utils/class-names/class-names'
import { formatNumber } from '@shared/utils/number/format-number'
import { InfoChip } from '../../atoms/info-chip'
import type { ProgressSeries } from '../../types/progress-series'
import { computeProgressTrend } from '../../utils/compute-progress-trend'
import { formatTrend } from '../../utils/format-trend'
import { CurvePlot } from '../curve-plot'
import './exercise-curve-card.scss'

// À trois chiffres, la valeur laisse moins de place à la tendance.
const LONG_VALUE = 100

type ExerciseCurveCardProps = {
  series: ProgressSeries
}

// La valeur du jour et la tendance ; toucher la courbe montre la valeur d'une autre séance.
export const ExerciseCurveCard = ({ series }: ExerciseCurveCardProps) => {
  const { t } = useTranslation('progression')
  const { points, unit } = series
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)
  const shown = points[selectedIndex ?? points.length - 1]
  const trend = computeProgressTrend(points)
  // La date prend la place du titre : rien ne bouge autour pendant que le doigt glisse.
  const label =
    selectedIndex === null ? t(`measure.${unit}`) : formatShortDateLabel(shown.completedAt)

  return (
    <section className="exercise-curve-card">
      <div className="exercise-curve-card__summary">
        <div aria-live="polite">
          <h2 className="exercise-curve-card__label">{label}</h2>
          <p
            className={classNames(
              'exercise-curve-card__value',
              shown.value >= LONG_VALUE && 'exercise-curve-card__value--long',
            )}
          >
            {formatNumber(shown.value, 1)}
            <span className="exercise-curve-card__unit">
              {t(`unitNames.${unit}`, { count: shown.value })}
            </span>
          </p>
        </div>
        {trend && <InfoChip label={formatTrend(trend, unit)} tone="wash" />}
      </div>
      <CurvePlot
        label={t('curves.plotLabel')}
        series={series}
        selectedIndex={selectedIndex}
        onSelect={setSelectedIndex}
      />
      {points.length === 1 && (
        <p className="exercise-curve-card__hint">{t('curves.singlePoint')}</p>
      )}
    </section>
  )
}
