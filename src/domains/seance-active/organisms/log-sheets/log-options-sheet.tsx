import { useTranslation } from 'react-i18next'
import { ListRow } from '@shared/molecules/list-row'
import { BottomSheet } from '@shared/organisms/bottom-sheet'

type LogOptionsSheetProps = {
  title: string
  onReplace: () => void
  onNote: () => void
  onRemove: () => void
  onClose: () => void
}

export const LogOptionsSheet = ({
  title,
  onReplace,
  onNote,
  onRemove,
  onClose,
}: LogOptionsSheetProps) => {
  const { t } = useTranslation('seanceActive')

  return (
    <BottomSheet title={title} onClose={onClose}>
      <ListRow title={t('log.options.replace')} icon="swap" onClick={onReplace} />
      <ListRow title={t('log.options.note')} icon="pencil" onClick={onNote} />
      <ListRow title={t('log.options.remove')} icon="close" onClick={onRemove} />
    </BottomSheet>
  )
}
