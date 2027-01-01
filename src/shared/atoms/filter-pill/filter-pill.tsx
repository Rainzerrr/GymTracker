import { classNames } from '@shared/utils/class-names/class-names'
import type { FilterPillProps } from './filter-pill.types'
import './filter-pill.scss'

export const FilterPill = ({ label, active, onClick }: FilterPillProps) => (
  <button
    type="button"
    className={classNames('filter-pill', active && 'filter-pill--active')}
    aria-pressed={active}
    onClick={onClick}
  >
    {label}
  </button>
)
