import { useTranslation } from 'react-i18next'
import { ExerciseThumbnail } from '@domains/seances/molecules/exercise-thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import type { MuscleContribution } from '../../types/volume-status'

type MuscleContributionsProps = {
  contributions: MuscleContribution[]
}

export const MuscleContributions = ({ contributions }: MuscleContributionsProps) => {
  const { t } = useTranslation('progression')

  return (
    <ul className="muscle-detail-sheet__exercises" aria-label={t('volume.detail.exercises')}>
      {contributions.map(({ exerciseId, name, sets, isDirect }) => (
        <li key={exerciseId}>
          <ListRow
            title={name}
            subtitle={t(isDirect ? 'volume.detail.directSets' : 'volume.detail.indirectSets', {
              count: sets,
            })}
            leading={<ExerciseThumbnail exerciseId={exerciseId} size="sm" />}
          />
        </li>
      ))}
    </ul>
  )
}
