import { WeekStripDay } from '../../molecules/week-strip-day'
import type { HomeDay } from '../../types/home-day'
import './week-strip.scss'

type WeekStripProps = {
  days: HomeDay[]
  selectedIndex: number
  onSelectDay: (index: number) => void
}

export const WeekStrip = ({ days, selectedIndex, onSelectDay }: WeekStripProps) => (
  <ul className="week-strip">
    {days.map((day) => (
      <li key={day.index}>
        <WeekStripDay
          day={day}
          isSelected={day.index === selectedIndex}
          onClick={() => onSelectDay(day.index)}
        />
      </li>
    ))}
  </ul>
)
