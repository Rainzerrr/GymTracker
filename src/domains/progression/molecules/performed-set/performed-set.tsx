import { useTranslation } from 'react-i18next'
import type { SetLogEntry } from '@domains/seance-active/types/set-log-entry'
import { formatNumber } from '@shared/utils/number/format-number'
import { formatMeasure } from '../../utils/format-measure'
import './performed-set.scss'

type PerformedSetProps = {
  set: SetLogEntry
  number: number
  onClick?: () => void
}

// « 25 × 15 » et l'effort ressenti. Toucher la série la corrige ; la version lue dit aussi son
// numéro et les unités.
export const PerformedSet = ({ set, number, onClick }: PerformedSetProps) => {
  const { t } = useTranslation('progression')
  const reps = formatMeasure(set.reps, 'reps')
  const isLoaded = set.weight > 0
  const shownValue = isLoaded ? `${formatNumber(set.weight)} × ${set.reps}` : reps
  const spokenValue = isLoaded ? `${formatMeasure(set.weight, 'kg')} × ${reps}` : reps
  const effort =
    set.rir === 'echec' ? t('sessionDetail.failure') : t('sessionDetail.rir', { value: set.rir })

  return (
    <button type="button" className="performed-set" disabled={!onClick} onClick={onClick}>
      <span className="performed-set__description">
        {t('sessionDetail.setDescription', { number, value: spokenValue })}
      </span>
      <span className="performed-set__value" aria-hidden="true">
        {shownValue}
      </span>
      {set.rir && <span className="performed-set__effort">{effort}</span>}
    </button>
  )
}
