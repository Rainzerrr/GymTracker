import { useTranslation } from 'react-i18next'
import './loading-barbell.scss'

// Une barre vide, puis une paire de disques à chaque étape.
const LOADED_WEIGHTS_KG = [20, 60, 100, 140]

const PLATES = [
  { id: 'large', inset: 46, width: 11, height: 44 },
  { id: 'medium', inset: 33, width: 10, height: 36 },
  { id: 'small', inset: 21, width: 9, height: 26 },
]

const BAR_WIDTH = 220
const BAR_HEIGHT = 48

// Le chargement de l'app, raconté par une barre qu'on charge.
export const LoadingBarbell = () => {
  const { t } = useTranslation('common')

  return (
    <div className="loading-barbell">
      <svg className="loading-barbell__bar" viewBox={`0 0 ${BAR_WIDTH} ${BAR_HEIGHT}`}>
        <rect className="loading-barbell__rod" x="0" y="21" width={BAR_WIDTH} height="6" rx="3" />
        {PLATES.map(({ id, inset, width, height }) => (
          <g key={id} className={`loading-barbell__plates loading-barbell__plates--${id}`}>
            <rect
              className="loading-barbell__plate loading-barbell__plate--left"
              x={inset}
              y={(BAR_HEIGHT - height) / 2}
              width={width}
              height={height}
              rx="4"
            />
            <rect
              className="loading-barbell__plate loading-barbell__plate--right"
              x={BAR_WIDTH - inset - width}
              y={(BAR_HEIGHT - height) / 2}
              width={width}
              height={height}
              rx="4"
            />
          </g>
        ))}
      </svg>
      <span className="loading-barbell__weight">
        <span className="loading-barbell__weights">
          {LOADED_WEIGHTS_KG.map((kilograms) => (
            <span key={kilograms}>{t('splash.weight', { kilograms })}</span>
          ))}
        </span>
      </span>
    </div>
  )
}
