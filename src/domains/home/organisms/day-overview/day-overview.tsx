import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import { useHomeActions } from '../../hooks/use-home-actions'
import { DayAction } from '../../molecules/day-action'
import { DayHero } from '../day-hero'
import { DayPanel } from '../day-panel'
import { HomeHeader } from '../home-header'
import { SessionPreviewSheet } from '../session-preview-sheet'
import { WeekSheet } from '../week-sheet'
import type { DayOverviewProps } from './day-overview.types'
import './day-overview.scss'

export const DayOverview = ({ overview }: DayOverviewProps) => {
  const { t } = useTranslation('home')
  const navigate = useNavigate()
  const { days, selectedDay, selectDay, daySession, isWeekEmpty, preview } = overview
  const [isListOpen, setIsListOpen] = useState(false)

  const openList = () => setIsListOpen(true)
  const closeList = () => setIsListOpen(false)
  const actions = useHomeActions(selectedDay, openList)
  const action = daySession?.action ?? (isWeekEmpty ? 'plan' : undefined)
  const canStart = action === 'start' || action === 'resume'
  const startLabel = canStart ? t(`action.${action}`) : undefined
  const sessionList = preview ? 'preview' : undefined

  return (
    <div className="day-overview">
      <HomeHeader
        streakCount={overview.streakCount}
        list={daySession ? sessionList : 'week'}
        onOpenList={openList}
      />
      <DayHero
        day={selectedDay}
        daySession={daySession}
        nextTrainingDay={overview.nextTrainingDay}
        isWeekEmpty={isWeekEmpty}
      />
      {action && <DayAction action={action} onClick={actions[action]} />}
      <DayPanel
        days={days}
        selectedIndex={selectedDay.index}
        onSelectDay={selectDay}
        volume={overview.volume}
        onVolumeClick={() => navigate('/progression/volume')}
        posture={overview.posture}
        isRestToday={selectedDay.isToday && !daySession && !isWeekEmpty}
      />
      {isListOpen && preview && (
        <SessionPreviewSheet
          preview={preview}
          startLabel={startLabel}
          onStart={actions.start}
          onClose={closeList}
        />
      )}
      {isListOpen && !daySession && (
        <WeekSheet days={days} onSelectDay={selectDay} onClose={closeList} />
      )}
    </div>
  )
}
