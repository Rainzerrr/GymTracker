import { useTranslation } from 'react-i18next'
import { IconButton } from '@shared/atoms/icon-button'
import './posture-tile.scss'

type PostureTileProps = {
  isValidated: boolean
  onOpen: () => void
  onValidate: () => void
}

// Le texte ouvre les étapes, la coche valide la routine du jour d'un seul geste.
export const PostureTile = ({ isValidated, onOpen, onValidate }: PostureTileProps) => {
  const { t } = useTranslation('home')
  const checkLabel = isValidated ? t('posture.validated') : t('posture.validate')
  const checkVariant = isValidated ? 'accent' : 'quiet'

  return (
    <div className="posture-tile">
      <button type="button" className="posture-tile__title" onClick={onOpen}>
        {t('posture.title')}
      </button>
      <IconButton
        icon="check"
        label={checkLabel}
        variant={checkVariant}
        size="sm"
        onClick={isValidated ? onOpen : onValidate}
      />
    </div>
  )
}
