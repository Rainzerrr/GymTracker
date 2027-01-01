import { useTranslation } from 'react-i18next'
import { ValuePicker } from '@shared/molecules/value-picker'
import { RirSelector } from '../../molecules/rir-selector'
import type { SetDraft } from '../../types/live-session'
import './set-fields.scss'

const MAX_REPS = 100

type SetFieldsProps = {
  value: SetDraft
  isBodyweight: boolean
  weightIncrement: number
  // Objectif du programme, absent quand on corrige une série passée
  target?: string
  onChange: (patch: Partial<SetDraft>) => void
}

// Poids, répétitions, RIR : la même saisie pour valider, corriger ou compléter après coup.
export const SetFields = ({
  value,
  isBodyweight,
  weightIncrement,
  target,
  onChange,
}: SetFieldsProps) => {
  const { t } = useTranslation('seanceActive')

  return (
    <div className="set-fields">
      {!isBodyweight && (
        <ValuePicker
          label={t('fields.weight')}
          hint={t('fields.kilograms')}
          value={value.weight}
          step={weightIncrement}
          onChange={(weight) => onChange({ weight })}
        />
      )}
      <ValuePicker
        label={t('fields.reps')}
        hint={target}
        value={value.reps}
        min={1}
        max={MAX_REPS}
        onChange={(reps) => onChange({ reps: Math.round(reps) })}
      />
      <RirSelector value={value.rir} onChange={(rir) => onChange({ rir })} />
    </div>
  )
}
