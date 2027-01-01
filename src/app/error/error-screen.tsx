import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { Button } from '@shared/atoms/button'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { PageTemplate } from '@shared/templates/page-template'
import './error-screen.scss'

type ErrorScreenProps = {
  title: string
  message: string
}

export const ErrorScreen = ({ title, message }: ErrorScreenProps) => {
  const { t } = useTranslation('common')
  const navigate = useNavigate()

  return (
    <PageTemplate>
      <div className="error-screen">
        <ScreenTitle title={title} subtitle={message} />
        <Button
          label={t('errors.backHome')}
          variant="accent"
          fullWidth
          onClick={() => navigate('/')}
        />
      </div>
    </PageTemplate>
  )
}
