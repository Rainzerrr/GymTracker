import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { BackHeader } from '@shared/molecules/back-header'
import { ScreenTitle } from '@shared/molecules/screen-title'
import { PageTemplate } from '@shared/templates/page-template'
import { useGoBack } from '@shared/hooks/use-go-back'
import { useLeaveGuard } from '../../hooks/use-leave-guard'
import { useWeekPlanDraft } from '../../hooks/use-week-plan-draft'
import { WeekDayRow } from '../../molecules/week-day-row'
import { DayAssignmentSheet } from '../../organisms/day-assignment-sheet'
import { LeaveConfirmSheet } from '../../organisms/leave-confirm-sheet'
import type { DayAssignmentValue } from '../../types/day-assignment'
import './week-plan-page.scss'

export const WeekPlanPage = () => {
  const { t } = useTranslation('seances')
  const { t: tCommon } = useTranslation('common')
  const goBack = useGoBack('/seances')
  const { sessions, days, sessionCount, isDirty, assign, save } = useWeekPlanDraft()
  const guard = useLeaveGuard({ isDirty })
  const [openDayIndex, setOpenDayIndex] = useState<number | null>(null)
  const openDay = openDayIndex === null ? undefined : days[openDayIndex]
  const subtitle = [
    t('weekPlan.sessions', { count: sessionCount }),
    t('weekPlan.restDays', { count: days.length - sessionCount }),
  ].join(', ')

  const handleSave = () => {
    if (guard.release()) {
      save()
      goBack()
    }
  }

  const handleSaveAndLeave = () => {
    save()
    guard.leave()
  }

  const handleSelect = (value: DayAssignmentValue) => {
    if (openDay) {
      assign(openDay.index, value)
      setOpenDayIndex(null)
    }
  }

  return (
    <PageTemplate
      header={
        <BackHeader
          onBack={goBack}
          action={<Button label={tCommon('actions.save')} onClick={handleSave} />}
        />
      }
    >
      <ScreenTitle title={t('weekPlan.title')} subtitle={subtitle} />
      <ul className="week-plan-page__days">
        {days.map((day) => (
          <li key={day.index}>
            <WeekDayRow day={day} onClick={() => setOpenDayIndex(day.index)} />
          </li>
        ))}
      </ul>
      {openDay && (
        <DayAssignmentSheet
          day={openDay}
          sessions={sessions}
          onSelect={handleSelect}
          onClose={() => setOpenDayIndex(null)}
        />
      )}
      {guard.isBlocked && (
        <LeaveConfirmSheet
          canSave
          onSave={handleSaveAndLeave}
          onDiscard={guard.leave}
          onStay={guard.stay}
        />
      )}
    </PageTemplate>
  )
}
