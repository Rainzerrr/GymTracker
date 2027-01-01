import { resolveImageUrl } from '@shared/utils/image/image-url'
import './athlete-cutout.scss'

type AthleteCutoutProps = {
  src: string
}

// Pratiquant posé sur le bas de son cadre : les plus grands sont coupés par ce bord, tête visible.
export const AthleteCutout = ({ src }: AthleteCutoutProps) => (
  <div className="athlete-cutout">
    <img className="athlete-cutout__image" src={resolveImageUrl(src)} alt="" decoding="async" />
  </div>
)
