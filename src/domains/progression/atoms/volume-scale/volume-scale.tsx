import { useTranslation } from 'react-i18next'
import type { VolumeStatus } from '../../types/volume-status'
import './volume-scale.scss'

const STATUSES: VolumeStatus[] = ['target', 'high', 'medium', 'low', 'none']

// Ce que veulent dire les couleurs de la silhouette.
export const VolumeScale = () => {
  const { t } = useTranslation('progression')

  return (
    <ul className="volume-scale">
      {STATUSES.map((status) => (
        <li key={status} className="volume-scale__step">
          {t(`volume.scale.${status}`)}
          <span className={`volume-scale__color volume-scale__color--${status}`} />
        </li>
      ))}
    </ul>
  )
}
