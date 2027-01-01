import { useTranslation } from 'react-i18next'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { WeekDayRow } from '../../molecules/week-day-row'
import type { HomeDay } from '../../types/home-day'
import './week-sheet.scss'

type WeekSheetProps = {
  days: HomeDay[]
  onSelectDay: (index: number) => void
  onClose: () => void
}

// Un jour de repos, la semaine n'est pas à l'écran : c'est d'ici qu'on rattrape une séance manquée
// ou qu'on regarde la prochaine.
export const WeekSheet = ({ days, onSelectDay, onClose }: WeekSheetProps) => {
  const { t } = useTranslation('home')

  const selectDay = (index: number) => {
    onSelectDay(index)
    onClose()
  }

  return (
    <BottomSheet title={t('week.title')} onClose={onClose}>
      <ul className="week-sheet">
        {days.map((day) => (
          <li key={day.index}>
            <WeekDayRow day={day} onClick={() => selectDay(day.index)} />
          </li>
        ))}
      </ul>
    </BottomSheet>
  )
}
