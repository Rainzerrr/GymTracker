import { ProgressRing } from '@shared/atoms/progress-ring'
import './floating-gauge.scss'

type FloatingGaugeProps = {
  // Avancement entre 0 et 1
  progress: number
  // Chiffre au centre de l'anneau
  figure?: string
  value: string
  label: string
}

// Variante de FloatingStat où un anneau de progression remplace l'icône.
export const FloatingGauge = ({ progress, figure, value, label }: FloatingGaugeProps) => (
  <div className="floating-gauge">
    <span className="floating-gauge__ring">
      <ProgressRing progress={progress}>{figure}</ProgressRing>
    </span>
    <span className="floating-gauge__text">
      <span className="floating-gauge__value">{value}</span>
      <span className="floating-gauge__label">{label}</span>
    </span>
  </div>
)
