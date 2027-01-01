import { useTranslation } from 'react-i18next'
import { OptionWheel } from '@shared/molecules/option-wheel'
import { SettingsSection } from '../../molecules/settings-section'
import { listRestOptions } from '../../utils/list-rest-options'
import './settings-rest.scss'

type SettingsRestProps = {
  defaultRest: string
  onChange: (defaultRest: string) => void
}

export const SettingsRest = ({ defaultRest, onChange }: SettingsRestProps) => {
  const { t } = useTranslation('reglages')

  return (
    <SettingsSection title={t('rest.label')}>
      <div className="settings-rest">
        <OptionWheel
          label={t('rest.label')}
          options={listRestOptions(defaultRest)}
          value={defaultRest}
          onChange={onChange}
        />
      </div>
    </SettingsSection>
  )
}
