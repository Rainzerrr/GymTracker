import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { FilterPill } from '@shared/atoms/filter-pill'
import type { MuscleFilter } from '../../utils/filter-exercises'
import './muscle-filters.scss'

const FILTERS: MuscleFilter[] = [
  'all',
  'dos',
  'pectoraux',
  'epaules',
  'bras',
  'quadriceps',
  'ischios',
  'abdos',
]

type MuscleFiltersProps = {
  value: MuscleFilter
  onChange: (value: MuscleFilter) => void
}

export const MuscleFilters = ({ value, onChange }: MuscleFiltersProps) => {
  const { t } = useTranslation('seances')
  const listRef = useRef<HTMLUListElement>(null)

  // Un filtre choisi d'avance peut se trouver hors de l'écran : on fait défiler jusqu'à lui.
  useEffect(() => {
    const list = listRef.current
    const active = list?.children[FILTERS.indexOf(value)] as HTMLElement | undefined

    if (list && active) {
      list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2
    }
  }, [value])

  return (
    <ul ref={listRef} className="muscle-filters" aria-label={t('picker.filtersLabel')}>
      {FILTERS.map((filter) => (
        <li key={filter} className="muscle-filters__item">
          <FilterPill
            label={t(`muscleGroups.${filter}`)}
            active={filter === value}
            onClick={() => onChange(filter)}
          />
        </li>
      ))}
    </ul>
  )
}
