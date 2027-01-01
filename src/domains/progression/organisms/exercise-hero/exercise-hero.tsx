import type { ReactNode } from 'react'
import { getExerciseIllustration } from '@domains/seances/utils/get-exercise-illustration'
import { classNames } from '@shared/utils/class-names/class-names'
import { AthleteBust } from '../../atoms/athlete-bust'
import './exercise-hero.scss'

type ExerciseHeroProps = {
  exerciseId: string
  name: string
  children?: ReactNode
}

// Titre et pratiquant côte à côte. Sans photo de cet exercice, le titre prend toute la largeur.
export const ExerciseHero = ({ exerciseId, name, children }: ExerciseHeroProps) => {
  const { imageUrl } = getExerciseIllustration(exerciseId)

  return (
    <div className={classNames('exercise-hero', imageUrl && 'exercise-hero--illustrated')}>
      {imageUrl && (
        <div className="exercise-hero__photo">
          <AthleteBust src={imageUrl} />
        </div>
      )}
      <h1 className="exercise-hero__title">{name}</h1>
      {children && <div className="exercise-hero__badge">{children}</div>}
    </div>
  )
}
