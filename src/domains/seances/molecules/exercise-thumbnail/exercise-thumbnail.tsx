import { Thumbnail } from '@shared/atoms/thumbnail'
import { getExerciseIllustration } from '../../utils/get-exercise-illustration'

type ExerciseThumbnailProps = {
  exerciseId: string
  size?: 'sm' | 'md'
}

export const ExerciseThumbnail = ({ exerciseId, size }: ExerciseThumbnailProps) => {
  const { imageUrl, icon } = getExerciseIllustration(exerciseId)

  return <Thumbnail src={imageUrl} fallbackIcon={icon} size={size} />
}
