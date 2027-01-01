import { useTranslation } from 'react-i18next'
import { Switch } from '@shared/atoms/switch'
import { OptionPicker } from '@shared/molecules/option-picker'
import { ValuePicker } from '@shared/molecules/value-picker'
import type { ExerciseConfig } from '../../types/exercise-config'
import { buildRestOptions } from '../../utils/build-rest-options'
import { RepRangeField } from '../../molecules/rep-range-field'
import './exercise-config-fields.scss'

const MAX_SETS = 12

type ExerciseConfigFieldsProps = {
  config: ExerciseConfig
  onChange: (config: ExerciseConfig) => void
}

// Séries, répétitions et repos d'un exercice : mêmes réglages à l'ajout et à la modification.
export const ExerciseConfigFields = ({ config, onChange }: ExerciseConfigFieldsProps) => {
  const { t } = useTranslation('seances')
  const patch = (changes: Partial<ExerciseConfig>) => onChange({ ...config, ...changes })

  return (
    <div className="exercise-config-fields">
      <ValuePicker
        label={t('config.sets')}
        value={config.sets}
        min={1}
        max={MAX_SETS}
        onChange={(sets) => patch({ sets: Math.round(sets) })}
      />
      <div className="exercise-config-fields__reps">
        <RepRangeField
          min={config.repsMin}
          max={config.repsMax}
          isMax={config.isMax}
          onChange={patch}
        />
        <div className="exercise-config-fields__max">
          <span>{t('config.max')}</span>
          <Switch
            label={t('config.max')}
            isOn={config.isMax}
            onChange={(isMax) => patch({ isMax })}
          />
        </div>
      </div>
      <OptionPicker
        label={t('config.rest')}
        hint={t('config.restHint')}
        options={buildRestOptions(config.restSeconds)}
        value={config.restSeconds}
        onChange={(restSeconds) => patch({ restSeconds })}
      />
    </div>
  )
}
