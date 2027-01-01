import { useTranslation } from 'react-i18next'
import { buildRestOptions } from '@domains/seances/utils/build-rest-options'
import { parseRestSeconds } from '@domains/seances/utils/parse-rest-seconds'
import { OptionPicker } from '@shared/molecules/option-picker'
import { SettingsSection } from '../../molecules/settings-section'
import './settings-rest.scss'

type SettingsRestProps = {
  defaultRest: string
  onChange: (defaultRest: string) => void
}

export const SettingsRest = ({ defaultRest, onChange }: SettingsRestProps) => {
  const { t } = useTranslation('reglages')
  const restSeconds = parseRestSeconds(defaultRest)

  return (
    <SettingsSection title={t('rest.label')}>
      <div className="settings-rest">
        <OptionPicker
          label={t('rest.label')}
          isLabelHidden
          options={buildRestOptions(restSeconds)}
          value={restSeconds}
          onChange={(seconds) => onChange(`${seconds}s`)}
        />
      </div>
    </SettingsSection>
  )
}
