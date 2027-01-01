import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '@shared/atoms/button'
import { ActionButton } from '@shared/molecules/action-button'
import { StatTile } from '@shared/molecules/stat-tile'
import { BottomSheet } from '@shared/organisms/bottom-sheet'
import { useLiveSessionContext } from '../../contexts/live-session-context'
import { useFinishOverview } from '../../hooks/use-finish-overview'
import { DiscardAction } from '../../molecules/discard-action'
import './finish-sheet.scss'

type FinishState = { isFinished: boolean; isCountedToLastSet: boolean; doneSets: number }

const getTextKey = ({ isFinished, isCountedToLastSet, doneSets }: FinishState) => {
  if (doneSets === 0) {
    return 'empty'
  }

  if (isCountedToLastSet) {
    return 'idle'
  }

  return isFinished ? 'complete' : 'partial'
}

export const FinishSheet = () => {
  const { t } = useTranslation('seanceActive')
  const { session, complete, discard, closeSheet } = useLiveSessionContext()
  const [openedAt] = useState(() => Date.now())
  const overview = useFinishOverview(session, openedAt)
  const { doneSets, totalSets, durationMinutes, recordCount } = overview
  const textKey = getTextKey(overview)

  return (
    <BottomSheet
      title={t(`finish.${textKey}.title`)}
      subtitle={t(`finish.${textKey}.text`, { count: doneSets, total: totalSets })}
      onClose={closeSheet}
    >
      {doneSets > 0 && (
        <>
          <div className="finish-sheet__stats">
            <StatTile value={String(durationMinutes)} label={t('stats.minutes')} />
            <StatTile value={String(doneSets)} label={t('stats.sets', { count: doneSets })} />
            <StatTile
              value={String(recordCount)}
              label={t('stats.records', { count: recordCount })}
            />
          </div>
          <ActionButton label={t('finish.save')} icon="check" onClick={() => complete(openedAt)} />
        </>
      )}
      <Button label={t('finish.continue')} variant="surface" fullWidth onClick={closeSheet} />
      <DiscardAction hasSets={doneSets > 0} onDiscard={discard} />
    </BottomSheet>
  )
}
