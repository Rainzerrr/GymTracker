import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { Icon } from '@shared/atoms/icon'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { SetChip } from '../../molecules/set-chip'
import { formatSet } from '../../utils/format-set'
import { buildSetSlots } from '../../utils/live-session/build-set-slots'
import type { SetSlot } from '../../utils/live-session/build-set-slots'
import { getCurrentExercise } from '../../utils/live-session/live-exercise'
import { addSet, restoreSkippedSet } from '../../utils/live-session/set-actions'
import './set-track.scss'

// Une série faite se corrige, une série passée redevient à faire, « + » en ajoute une.
export const SetTrack = () => {
  const { t } = useTranslation('seanceActive')
  const { session, apply, openSheet } = useLiveSessionContext()
  const listRef = useRef<HTMLOListElement>(null)
  const exercise = getCurrentExercise(session)
  const slots = buildSetSlots(exercise, session.draft)
  const handledSets = exercise.sets.length + exercise.skippedSets

  useEffect(() => {
    const list = listRef.current
    const current = list?.querySelector<HTMLElement>('[aria-current]')?.parentElement

    // On ne fait défiler que la liste : `scrollIntoView` déplacerait aussi la page.
    if (list && current) {
      list.scrollTo({ left: current.offsetLeft - (list.clientWidth - current.clientWidth) / 2 })
    }
  }, [exercise.id, handledSets])

  const handleSelect = ({ number, status }: SetSlot) => {
    if (status === 'done') {
      openSheet({ kind: 'set', position: { exerciseId: exercise.id, setIndex: number - 1 } })
    }

    if (status === 'skipped') {
      apply((current) => restoreSkippedSet(current, exercise.id))
    }
  }

  return (
    <ol ref={listRef} className="set-track">
      {slots.map((slot) => (
        <li key={slot.number} className="set-track__item">
          <SetChip
            number={slot.number}
            status={slot.status}
            value={formatSet(t, slot)}
            label={t(`set.status.${slot.status}`, { number: slot.number, set: formatSet(t, slot) })}
            onClick={() => handleSelect(slot)}
          />
        </li>
      ))}
      <li className="set-track__item set-track__item--add">
        <button
          type="button"
          className="set-track__add"
          aria-label={t('set.add')}
          onClick={() => apply((current) => addSet(current, exercise.id))}
        >
          <Icon name="plus" />
        </button>
      </li>
    </ol>
  )
}
