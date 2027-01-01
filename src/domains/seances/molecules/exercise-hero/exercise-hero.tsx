import { classNames } from '@shared/utils/class-names/class-names'
import { AthleteCutout } from '../../atoms/athlete-cutout'
import type { LibraryExercise } from '../../types/library-exercise'
import { formatExerciseMeta } from '../../utils/format-exercise-meta'
import { getExerciseIllustration } from '../../utils/get-exercise-illustration'
import { getExerciseName } from '../../utils/get-exercise-name'
import './exercise-hero.scss'

// Au-delà, le mot ne tient plus à côté du pratiquant dans la grande taille
const LONG_WORD_LENGTH = 10

type ExerciseHeroProps = {
  exercise: LibraryExercise
}

export const ExerciseHero = ({ exercise }: ExerciseHeroProps) => {
  const { imageUrl } = getExerciseIllustration(exercise.id)
  const name = getExerciseName(exercise.id, exercise.name)
  const hasLongWord = name.split(' ').some((word) => word.length > LONG_WORD_LENGTH)
  const titleClassName = classNames(
    'exercise-hero__title',
    imageUrl && hasLongWord && 'exercise-hero__title--compact',
  )

  return (
    <div className={classNames('exercise-hero', imageUrl && 'exercise-hero--illustrated')}>
      <div className="exercise-hero__text">
        <h1 className={titleClassName}>{name}</h1>
        <p className="exercise-hero__meta">{formatExerciseMeta(exercise.id)}</p>
      </div>
      {imageUrl && (
        <div className="exercise-hero__photo">
          <AthleteCutout src={imageUrl} />
        </div>
      )}
    </div>
  )
}
