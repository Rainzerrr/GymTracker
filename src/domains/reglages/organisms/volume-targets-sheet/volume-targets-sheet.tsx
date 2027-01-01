import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { Stepper } from '@shared/molecules/stepper'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { MUSCLE_REGIONS } from '@domains/progression/data/muscle-config'
import type { Muscle } from '@domains/seances/types/muscle'
import { SettingRow } from '../../molecules/setting-row'
import './volume-targets-sheet.scss'

const MUSCLES = MUSCLE_REGIONS.flatMap(({ muscles }) => muscles)
const MIN_TARGET_SETS = 1
const MAX_TARGET_SETS = 40

type VolumeTargetsSheetProps = {
  targets: Record<Muscle, number>
  hasCustomTargets: boolean
  onTargetChange: (muscle: Muscle, sets: number) => void
  onReset: () => void
  onClose: () => void
}

export const VolumeTargetsSheet = ({
  targets,
  hasCustomTargets,
  onTargetChange,
  onReset,
  onClose,
}: VolumeTargetsSheetProps) => {
  const { t } = useTranslation('reglages')
  const { t: tProgression } = useTranslation('progression')

  return (
    <BottomSheet title={t('volume.setsPerMuscle')} subtitle={t('volume.hint')} onClose={onClose}>
      <div className="volume-targets-sheet__list">
        {MUSCLES.map((muscle) => (
          <SettingRow
            key={muscle}
            title={tProgression(`volume.muscles.${muscle}`)}
            control={
              <Stepper
                value={targets[muscle]}
                min={MIN_TARGET_SETS}
                max={MAX_TARGET_SETS}
                onChange={(sets) => onTargetChange(muscle, sets)}
              />
            }
          />
        ))}
      </div>
      <Button
        label={t('volume.reset')}
        variant="surface"
        fullWidth
        disabled={!hasCustomTargets}
        onClick={onReset}
      />
    </BottomSheet>
  )
}
