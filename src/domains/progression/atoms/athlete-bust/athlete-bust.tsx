import './athlete-bust.scss'

type AthleteBustProps = {
  src: string
}

// Pratiquant sur toute la largeur du cadre : trop grand, il est coupé en bas ; plus petit, il se
// pose dessus. `Athlete`, lui, montre toujours l'image entière.
export const AthleteBust = ({ src }: AthleteBustProps) => (
  <span className="athlete-bust">
    <img className="athlete-bust__image" src={src} alt="" decoding="async" />
  </span>
)
