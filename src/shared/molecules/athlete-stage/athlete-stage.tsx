import type { ReactNode } from 'react'
import { Athlete } from '../../atoms/athlete'
import './athlete-stage.scss'

type AthleteStageProps = {
  src: string
  // Repères posés au pied de la photo
  children?: ReactNode
}

// Athlète posé sur ce qui suit, quelle que soit la hauteur de l'écran : le bouton cache le bas de la
// photo, sa coupe ne se voit jamais.
export const AthleteStage = ({ src, children }: AthleteStageProps) => (
  <div className="athlete-stage">
    <div className="athlete-stage__photo">
      <Athlete src={src} />
    </div>
    <div className="athlete-stage__footer">{children}</div>
  </div>
)
