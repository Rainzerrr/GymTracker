import { useState } from 'react'
import { Button } from '@shared/atoms/button'
import type { ConfirmActionProps } from './confirm-action.types'
import './confirm-action.scss'

// L'encart est plus haut que le bouton qu'il remplace : en bas de page, il faut le ramener à l'écran.
const revealOnMount = (element: HTMLElement | null) => element?.scrollIntoView({ block: 'nearest' })

// Action lourde de conséquences en deux temps : un premier bouton, puis un encart d'avertissement à confirmer.
export const ConfirmAction = ({
  triggerLabel,
  triggerVariant = 'danger',
  warning,
  cancelLabel,
  confirmLabel,
  confirmVariant = 'danger',
  onConfirm,
}: ConfirmActionProps) => {
  const [isConfirming, setIsConfirming] = useState(false)

  const handleConfirm = () => {
    setIsConfirming(false)
    onConfirm()
  }

  if (!isConfirming) {
    return (
      <Button
        label={triggerLabel}
        variant={triggerVariant}
        fullWidth
        onClick={() => setIsConfirming(true)}
      />
    )
  }

  return (
    <div ref={revealOnMount} className="confirm-action">
      <p className="confirm-action__warning">{warning}</p>
      <div className="confirm-action__actions">
        <Button
          label={cancelLabel}
          variant="surface"
          fullWidth
          onClick={() => setIsConfirming(false)}
        />
        <Button label={confirmLabel} variant={confirmVariant} fullWidth onClick={handleConfirm} />
      </div>
    </div>
  )
}
