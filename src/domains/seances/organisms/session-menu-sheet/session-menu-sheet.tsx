import { useTranslation } from 'react-i18next'
import { Thumbnail } from '@shared/atoms/thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import { BottomSheet } from '@shared/organisms/bottom-sheet'

type SessionMenuSheetProps = {
  canReorder: boolean
  onCreate: () => void
  onPlan: () => void
  onReorder: () => void
  onClose: () => void
}

// Ouverte par le « + » : la liste elle-même ne montre que les séances.
export const SessionMenuSheet = ({
  canReorder,
  onCreate,
  onPlan,
  onReorder,
  onClose,
}: SessionMenuSheetProps) => {
  const { t } = useTranslation('seances')

  return (
    <BottomSheet title={t('list.title')} onClose={onClose}>
      <ListRow
        leading={<Thumbnail fallbackIcon="plus" size="sm" />}
        title={t('menu.create')}
        variant="accent"
        onClick={onCreate}
      />
      <ListRow
        leading={<Thumbnail fallbackIcon="calendar" size="sm" />}
        title={t('menu.plan')}
        onClick={onPlan}
      />
      {canReorder && (
        <ListRow
          leading={<Thumbnail fallbackIcon="list" size="sm" />}
          title={t('menu.reorder')}
          onClick={onReorder}
        />
      )}
    </BottomSheet>
  )
}
