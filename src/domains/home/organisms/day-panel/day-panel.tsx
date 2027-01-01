import { useState } from 'react'
import { Panel } from '@shared/atoms/panel'
import { PostureTile } from '../../molecules/posture-tile'
import { VolumeTile } from '../../molecules/volume-tile'
import { PostureRoutine } from '../posture-routine'
import { PostureRoutineSheet } from '../posture-routine-sheet'
import { WeekStrip } from '../week-strip'
import type { DayPanelProps } from './day-panel.types'
import './day-panel.scss'

export const DayPanel = ({
  days,
  selectedIndex,
  onSelectDay,
  volume,
  onVolumeClick,
  posture,
  isRestToday,
}: DayPanelProps) => {
  const [isSheetOpen, setIsSheetOpen] = useState(false)
  const hasSteps = posture.steps.length > 0
  const showsRoutine = posture.isEnabled && hasSteps && isRestToday

  // Un jour de repos, la routine prend toute la place : la semaine s'ouvre depuis l'en-tête.
  if (showsRoutine) {
    return (
      <Panel>
        <PostureRoutine {...posture} />
      </Panel>
    )
  }

  return (
    <Panel>
      <WeekStrip days={days} selectedIndex={selectedIndex} onSelectDay={onSelectDay} />
      <div className="day-panel__tiles">
        <VolumeTile {...volume} onClick={onVolumeClick} />
        {posture.isEnabled && (
          <PostureTile
            isValidated={posture.isValidated}
            onOpen={() => setIsSheetOpen(true)}
            onValidate={posture.validate}
          />
        )}
      </div>
      {isSheetOpen && (
        <PostureRoutineSheet posture={posture} onClose={() => setIsSheetOpen(false)} />
      )}
    </Panel>
  )
}
