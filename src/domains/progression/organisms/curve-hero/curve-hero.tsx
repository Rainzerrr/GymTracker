import type { ReactNode } from 'react'
import { getExerciseIllustration } from '@domains/seances/utils/get-exercise-illustration'
import { classNames } from '@shared/utils/class-names/class-names'
import { AthleteBust } from '../../atoms/athlete-bust'
import './curve-hero.scss'

type CurveHeroProps = {
  exerciseId: string
  name: string
  children?: ReactNode
}

// Titre et pratiquant côte à côte. Sans photo de cet exercice, le titre prend toute la largeur.
export const CurveHero = ({ exerciseId, name, children }: CurveHeroProps) => {
  const { imageUrl } = getExerciseIllustration(exerciseId)

  return (
    <div className={classNames('curve-hero', imageUrl && 'curve-hero--illustrated')}>
      {imageUrl && (
        <div className="curve-hero__photo">
          <AthleteBust src={imageUrl} />
        </div>
      )}
      <h1 className="curve-hero__title">{name}</h1>
      {children && <div className="curve-hero__badge">{children}</div>}
    </div>
  )
}
