import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { TextAction } from '@shared/atoms/text-action'

type DiscardActionProps = {
  hasSets: boolean
  onDiscard: () => void
}

// Irréversible : un second appui confirme, sauf s'il n'y a rien à perdre.
export const DiscardAction = ({ hasSets, onDiscard }: DiscardActionProps) => {
  const { t } = useTranslation('seanceActive')
  const [isArmed, setIsArmed] = useState(false)
  const labelKey = isArmed ? 'finish.discardConfirm' : 'finish.discard'

  return (
    <TextAction
      label={t(hasSets ? labelKey : 'finish.leave')}
      variant="danger"
      onClick={() => (hasSets && !isArmed ? setIsArmed(true) : onDiscard())}
    />
  )
}
