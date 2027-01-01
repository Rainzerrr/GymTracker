import './athlete.scss'

type AthleteProps = {
  src: string
  // Posé sur le bas du cadre (pratiquant coupé à la taille) ou centré dedans.
  align?: 'bottom' | 'center'
}

// Pratiquant détouré, purement illustratif : le titre voisin dit de quoi il s'agit.
export const Athlete = ({ src, align = 'bottom' }: AthleteProps) => (
  <img className={`athlete athlete--${align}`} src={src} alt="" decoding="async" />
)
