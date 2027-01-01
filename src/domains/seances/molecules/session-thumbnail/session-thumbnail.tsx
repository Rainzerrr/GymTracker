import { Thumbnail } from '@shared/atoms/thumbnail'
import { getAthleteFit } from '../../utils/get-athlete-fit'

type SessionThumbnailProps = {
  imageUrl: string
}

export const SessionThumbnail = ({ imageUrl }: SessionThumbnailProps) => (
  <Thumbnail src={imageUrl} size="sm" fit={getAthleteFit(imageUrl)} />
)
