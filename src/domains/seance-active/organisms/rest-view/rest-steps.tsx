import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { Icon } from '@shared/atoms/icon'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useExerciseDetails } from '../../hooks/use-exercise-details'
import { useLiveDuel } from '../../hooks/use-live-duel'
import { StepRow } from '../../molecules/step-row'
import { formatLoad, formatRir, formatSet } from '../../utils/format-set'
import { findExercise, getCurrentExercise } from '../../utils/live-session/live-exercise'
import './rest-steps.scss'

// Pendant le repos : la série qu'on vient de faire, encore corrigeable, et celle qui arrive.
export const RestSteps = () => {
  const { t } = useTranslation('seanceActive')
  const { session, openSheet } = useLiveSessionContext()
  const nextExercise = getCurrentExercise(session)
  const { name } = useExerciseDetails(nextExercise)
  const { lastRound } = useLiveDuel(session)
  const position = session.lastValidatedSet
  const lastExercise = position && findExercise(session, position.exerciseId)
  const lastSet = position && lastExercise?.sets[position.setIndex]
  const noteExerciseId = lastExercise?.id ?? nextExercise.id
  const hasNote = Boolean(findExercise(session, noteExerciseId)?.note)
  const nextSetKey = lastExercise?.id === nextExercise.id ? 'rest.nextSet' : 'rest.nextExercise'

  return (
    <div className="rest-steps">
      {position && lastSet && (
        <StepRow
          icon="check"
          title={[formatLoad(t, lastSet), formatRir(t, lastSet.rir)].filter(Boolean).join(', ')}
          subtitle={t(lastRound ? `duel.round.${lastRound.outcome}` : 'rest.lastSet', {
            number: position.setIndex + 1,
            set: lastRound && formatSet(t, lastRound.previousSet),
          })}
          action={
            <Button
              label={t('rest.correct')}
              variant="quiet"
              size="sm"
              onClick={() => openSheet({ kind: 'set', position })}
            />
          }
        />
      )}
      <StepRow
        icon="right"
        isHighlighted
        title={formatLoad(t, session.draft)}
        subtitle={t(nextSetKey, {
          name,
          number: nextExercise.sets.length + 1,
          total: nextExercise.setCount - nextExercise.skippedSets,
        })}
        action={
          <Button
            label={t('rest.adjust')}
            variant="quiet"
            size="sm"
            onClick={() => openSheet({ kind: 'draft' })}
          />
        }
      />
      <button
        type="button"
        className="rest-steps__note"
        onClick={() => openSheet({ kind: 'note', exerciseId: noteExerciseId })}
      >
        <Icon name="pencil" size="sm" />
        {t(hasNote ? 'note.edit' : 'note.add')}
      </button>
    </div>
  )
}
