import { useBlocker } from 'react-router-dom'

type CloseOnBackProps = {
  onClose: () => void
}

// Le retour arrière referme la feuille au lieu de quitter l'écran qui est dessous.
export const CloseOnBack = ({ onClose }: CloseOnBackProps) => {
  useBlocker(({ historyAction }) => {
    const isGoingBack = historyAction === 'POP'

    if (isGoingBack) {
      onClose()
    }

    return isGoingBack
  })

  return null
}
