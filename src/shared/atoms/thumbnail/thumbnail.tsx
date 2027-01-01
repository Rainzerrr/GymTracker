import { Icon } from '@shared/atoms/icon'
import type { IconName } from '@shared/atoms/icon'
import { resolveThumbnailUrl } from '@shared/utils/image/image-url'
import { classNames } from '@shared/utils/class-names/class-names'
import './thumbnail.scss'

type ThumbnailProps = {
  src?: string | null
  // Repère neutre affiché tant qu'il n'y a pas d'image
  fallbackIcon?: IconName
  size?: 'sm' | 'md'
  // Cadrage sur le haut du corps, ou image entière pour les poses allongées
  fit?: 'cover' | 'contain'
}

export const Thumbnail = ({
  src,
  fallbackIcon = 'dumbbell',
  size = 'md',
  fit = 'cover',
}: ThumbnailProps) => (
  <span className={classNames('thumbnail', `thumbnail--${size}`)}>
    {src ? (
      <img
        className={`thumbnail__image thumbnail__image--${fit}`}
        src={resolveThumbnailUrl(src)}
        alt=""
        loading="lazy"
        decoding="async"
      />
    ) : (
      <Icon name={fallbackIcon} />
    )}
  </span>
)
