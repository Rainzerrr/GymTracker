import { useTranslation } from 'react-i18next'
import { classNames } from '@shared/utils/class-names/class-names'
import type { RirValue } from '../../types/rir-value'
import type { RirSelectorProps } from './rir-selector.types'
import './rir-selector.scss'

const RIR_OPTIONS: RirValue[] = ['3', '2', '1', '0', 'echec']

// Facultatif : retoucher la valeur choisie l'efface.
export const RirSelector = ({ value, onChange }: RirSelectorProps) => {
  const { t } = useTranslation('seanceActive')

  return (
    <fieldset className="rir-selector">
      <legend className="rir-selector__header">
        <span className="rir-selector__label">{t('rir.label')}</span>
        <span className="rir-selector__hint">{t('rir.hint')}</span>
      </legend>
      <div className="rir-selector__options">
        {RIR_OPTIONS.map((option) => (
          <button
            key={option}
            type="button"
            className={classNames(
              'rir-selector__option',
              value === option && 'rir-selector__option--selected',
            )}
            aria-pressed={value === option}
            onClick={() => onChange(value === option ? null : option)}
          >
            {option === 'echec' ? t('rir.failure') : option}
          </button>
        ))}
      </div>
    </fieldset>
  )
}
