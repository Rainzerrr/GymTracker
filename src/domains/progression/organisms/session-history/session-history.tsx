import { useTranslation } from 'react-i18next'
import { Thumbnail } from '@shared/atoms/thumbnail'
import { ListRow } from '@shared/molecules/list-row'
import type { HistoryItem } from '../../types/history-item'
import { formatSessionDate } from '../../utils/format-session-date'
import './session-history.scss'

type SessionHistoryProps = {
  items: HistoryItem[]
  onSelect: (id: string) => void
}

// Le pratiquant d'une séance de jambes se montre en pied.
const isFullLength = ({ focus }: HistoryItem) => focus === 'lower' || focus === 'full-body'

export const SessionHistory = ({ items, onSelect }: SessionHistoryProps) => {
  const { t } = useTranslation('progression')

  return (
    <ul className="session-history">
      {items.map((item) => (
        <li key={item.id}>
          <ListRow
            title={item.name}
            subtitle={t('sessions.meta', {
              date: formatSessionDate(item.completedAt, 'short'),
              count: item.durationMinutes,
            })}
            leading={
              <Thumbnail src={item.imageUrl} fit={isFullLength(item) ? 'contain' : 'cover'} />
            }
            trailing={
              <span className="session-history__xp">{t('xp', { amount: item.xpGained })}</span>
            }
            onClick={() => onSelect(item.id)}
          />
        </li>
      ))}
    </ul>
  )
}
